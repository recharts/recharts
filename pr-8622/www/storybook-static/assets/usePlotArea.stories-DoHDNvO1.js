import{R as t}from"./iframe-C8WzLcL-.js";import{x as a}from"./RechartsWrapper-CyWDYFc3.js";import{R as p}from"./zIndexSlice-Bi3YIPUw.js";import{C as n}from"./ComposedChart-D8jSx7oK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-sOl4RooF.js";import{X as l}from"./XAxis-BfPi4vDZ.js";import{Y as h}from"./YAxis-CsspcPYt.js";import{L as c}from"./Legend-DcHT9vRW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CYGUEtF-.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEw3_g-.js";import"./index-Bse_8bc5.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./getRadiusAndStrokeWidthFromDot-BOxSj4mj.js";import"./Layer-CWrj9N4-.js";import"./Curve-DLvDaZW2.js";import"./types-Dka_elXD.js";import"./step-CPJg15Rk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BZT5DK83.js";import"./dataEntryStyles-CyDt4jHV.js";import"./Label-BW7OeOik.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./ActivePoints-Dw6pfexp.js";import"./Dot-CkTegHCm.js";import"./activeStyles-BV0d9NUc.js";import"./Symbols-CW_hReEf.js";import"./symbol-BHGaigaq.js";import"./ErrorBarContext-CIpcSVVB.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./useEffectiveDataKey-mjrY4sxR.js";import"./CartesianAxis-dwzG4X9-.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
