import{R as t}from"./iframe-BjSIIAae.js";import{z as a}from"./RechartsWrapper-fmBRAI2K.js";import{R as p}from"./zIndexSlice-CVwCfPpD.js";import{C as n}from"./ComposedChart-C1j41CsT.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CwCGSRTL.js";import{X as l}from"./XAxis-BZSvsukR.js";import{Y as h}from"./YAxis-j7buOo5Y.js";import{L as c}from"./Legend-2RSSiagQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQ-2WDpW.js";import"./get-CjriyByo.js";import"./axisSelectors-BLMled7l.js";import"./redux-toolkit.esm-DAmDCQPp.js";import"./index-DJO51pgm.js";import"./index-rtWt6BBQ.js";import"./polarAxisSelectors-VeGcuJ8u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr7GAk9V.js";import"./index-CyrVuynB.js";import"./index-C72bKioL.js";import"./renderedTicksSlice-CphhCx0g.js";import"./index-BQ9DJwAu.js";import"./fillDefinitions-CM1Dmkqq.js";import"./CartesianChart-MWN2xsI0.js";import"./chartDataContext-C8NHUwIf.js";import"./CategoricalChart-DD6jfreX.js";import"./getRadiusAndStrokeWidthFromDot-pfOOYjjB.js";import"./Layer-CVLA0PUO.js";import"./Curve-_Kfg1PBz.js";import"./types-B-9_zkoM.js";import"./step-q48WExvp.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D012TjGI.js";import"./dataEntryStyles-DxriHJI8.js";import"./Label-K60ol7mR.js";import"./Text-KXZakidp.js";import"./ZIndexLayer--j67EIWz.js";import"./ActivePoints-BrOCTqq8.js";import"./Dot-CxnkI1XZ.js";import"./activeStyles-CxTYu7f5.js";import"./useAnimationId-sywHFO1Y.js";import"./Symbols-DGV3I6kD.js";import"./symbol-DPWvYLjt.js";import"./ErrorBarContext-BvhwwyOe.js";import"./SetGraphicalItem-Cfj13pD7.js";import"./ActiveShapeUtils-CmQ6d1Zg.js";import"./useEffectiveDataKey-SNJjpH0t.js";import"./CartesianAxis-CVltJ7Sx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-CVCGaW3q.js";import"./uniqBy-Dzkcdn6H.js";import"./iteratee-3mtdMtI-.js";import"./isArguments-yB-y1yaH.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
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
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
