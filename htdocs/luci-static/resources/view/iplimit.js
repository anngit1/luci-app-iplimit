'use strict';
'require view';
'require form';
'require uci';

return view.extend({
	load: function() {
		return uci.load('iplimit');
	},

	render: function() {
		var m, s, o;

		m = new form.Map('iplimit', _('IP Speed Limiter'),
			_('Limit download and upload speeds per client IPv4 address using tc (HTB + IFB). ' +
			  'Changes apply immediately after clicking <b>Save &amp; Apply</b>. ' +
			  'Note: Disable Software/Hardware Flow Offloading in Network &rarr; Firewall so packets pass through tc.'));

		// Global settings
		s = m.section(form.NamedSection, 'settings', 'global', _('Global Settings'));
		s.anonymous = false;
		s.addremove = false;

		o = s.option(form.Flag, 'enabled', _('Enable IP Speed Limiter'));
		o.default = '1';
		o.rmempty = false;

		o = s.option(form.Value, 'interface', _('LAN Interface'),
			_('Bridge interface facing client devices (default: br-lan). Works with 5G wwan0, Ethernet WAN, or USB tethering.'));
		o.default = 'br-lan';
		o.rmempty = false;

		o = s.option(form.Value, 'default_rate_mbps', _('Default Unthrottled Ceiling (Mbps)'),
			_('Maximum bandwidth shared by clients that do NOT have a rule below (e.g. 1000 Mbps).'));
		o.datatype = 'uinteger';
		o.default = '1000';
		o.rmempty = false;

		// Per-IP Rules
		s = m.section(form.GridSection, 'rule', _('IP Speed Limit Rules'));
		s.anonymous = true;
		s.addremove = true;
		s.sortable = true;
		s.nodescriptions = true;

		o = s.option(form.Flag, 'enabled', _('Enabled'));
		o.default = '1';
		o.editable = true;
		o.rmempty = false;

		o = s.option(form.Value, 'name', _('Device Name'));
		o.placeholder = 'Living Room TV';
		o.rmempty = false;

		o = s.option(form.Value, 'ip', _('IPv4 Address'));
		o.datatype = 'ip4addr';
		o.placeholder = '192.168.1.150';
		o.rmempty = false;

		o = s.option(form.Value, 'download_kbps', _('Download (Kbps)'),
			_('1024 = 1 Mbps, 5120 = 5 Mbps, 10240 = 10 Mbps, 0 = unlimited'));
		o.datatype = 'uinteger';
		o.default = '5120';
		o.placeholder = '5120';
		o.rmempty = false;

		o = s.option(form.Value, 'upload_kbps', _('Upload (Kbps)'),
			_('1024 = 1 Mbps, 2048 = 2 Mbps, 5120 = 5 Mbps, 0 = unlimited'));
		o.datatype = 'uinteger';
		o.default = '2048';
		o.placeholder = '2048';
		o.rmempty = false;

		return m.render();
	}
});
