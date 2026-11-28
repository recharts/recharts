import{R as t}from"./iframe-BdpCzGqu.js";import{z as a}from"./RechartsWrapper-DkGCsAhd.js";import{R as p}from"./zIndexSlice-DayV1G5v.js";import{C as n}from"./ComposedChart-CtuBguUR.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C4U3CHmi.js";import{X as l}from"./XAxis-NN7PdKOY.js";import{Y as h}from"./YAxis-B2Tkb1sD.js";import{L as c}from"./Legend-2ep7GJhG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1p0wi-3.js";import"./get-CjriyByo.js";import"./axisSelectors-D_X1DQPD.js";import"./redux-toolkit.esm-C1ya2Wlg.js";import"./index-DQ4v35bN.js";import"./index-CqNZ9ldg.js";import"./polarAxisSelectors-CtV-vhMj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BX1aDndF.js";import"./index-CE9lIKsR.js";import"./index-nNnnvDWz.js";import"./renderedTicksSlice-BLCcjwa_.js";import"./index-C5JhnkJx.js";import"./fillDefinitions-BJyScwPN.js";import"./CartesianChart-DxXz6ODV.js";import"./chartDataContext-BTQoufxn.js";import"./CategoricalChart-CCmyjZdZ.js";import"./getRadiusAndStrokeWidthFromDot-C87bW0pc.js";import"./Layer-D0xDKWeu.js";import"./Curve-B-N7yjAP.js";import"./types-CE7IHah8.js";import"./step-DiChhlLk.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Dqlrlsux.js";import"./Label-bYXYNfoE.js";import"./Text-D7WLjuUi.js";import"./ZIndexLayer-BkQKyrx2.js";import"./ActivePoints-9ZUR0vZL.js";import"./Dot-Dy1JwoVv.js";import"./activeStyles-DZO2l5xV.js";import"./useAnimationId-DpnKdLqL.js";import"./Symbols-CIwhmlGO.js";import"./symbol-BiuKElIR.js";import"./ErrorBarContext-XaPST0ve.js";import"./SetGraphicalItem-FxQgH1LC.js";import"./ActiveShapeUtils-BKNAmvDg.js";import"./useEffectiveDataKey-F0ltcMZE.js";import"./CartesianAxis-DhVkLf9p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DkGpDXEs.js";import"./uniqBy-CmP_KEXj.js";import"./iteratee-B7ur_06z.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
