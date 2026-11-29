import{R as t}from"./iframe-B92na48I.js";import{y as p}from"./RechartsWrapper-Byb9LK0l.js";import{R as a}from"./zIndexSlice-DW3y1ABj.js";import{C as n}from"./ComposedChart-CAoPp8dd.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-NFCUVfTP.js";import{X as d}from"./XAxis-CxZvJIOE.js";import{Y as h}from"./YAxis-EydTEFfS.js";import{L as g}from"./Legend-CYew3gco.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DHZF0air.js";import"./get-CjriyByo.js";import"./axisSelectors-DxYk_FL0.js";import"./redux-toolkit.esm-Hqt_jeL3.js";import"./index-St5GVOCn.js";import"./index-BUP1LnQ-.js";import"./polarAxisSelectors-Bl0uaXnM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-oWGp4X9q.js";import"./index-Ctl_6pfh.js";import"./index-CaF59ucd.js";import"./renderedTicksSlice-D4V2BRFh.js";import"./index-CvqTBBls.js";import"./fillDefinitions-EDWQam_6.js";import"./CartesianChart-CHKvVOda.js";import"./chartDataContext-CFBlzNQB.js";import"./CategoricalChart-DpOaLd4g.js";import"./getRadiusAndStrokeWidthFromDot-BclJolnX.js";import"./Layer-CSkMjc0P.js";import"./Curve-Cp1c1ab1.js";import"./types-UmPV5Hpb.js";import"./step-CX7u3vzI.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BgU-ys9D.js";import"./Label-Crpjx1ju.js";import"./Text-BPGN8Jd5.js";import"./ZIndexLayer-CNpsMA2k.js";import"./ActivePoints-BJGtU42y.js";import"./Dot-BKbvTXX_.js";import"./activeStyles-Cm2KRlBC.js";import"./useAnimationId-OzC2qqWk.js";import"./Symbols-BLQydC5i.js";import"./symbol-Cgnsch1o.js";import"./ErrorBarContext-DSmI776o.js";import"./SetGraphicalItem-DMiaCKvC.js";import"./ActiveShapeUtils-V0Ex0b07.js";import"./useEffectiveDataKey-CnYzPBM7.js";import"./CartesianAxis-ou2TV1V0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DcVE0Bih.js";import"./uniqBy-uktRAi5x.js";import"./iteratee-CdU6DWeb.js";import"./isArguments-yB-y1yaH.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,lt as __namedExportsOrder,ct as default};
