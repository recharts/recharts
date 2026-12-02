import{R as t}from"./iframe-cfXf34DH.js";import{z as a}from"./RechartsWrapper-CgsKdOqN.js";import{R as p}from"./zIndexSlice-B2K6Az4H.js";import{C as n}from"./ComposedChart-BRMXiBoc.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-z_ioQVXr.js";import{X as l}from"./XAxis-yQNuzLC_.js";import{Y as h}from"./YAxis-CTLk6JV3.js";import{L as c}from"./Legend-B3AKkWcv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmNN-JDB.js";import"./get-cmkoey9f.js";import"./axisSelectors-DwTGNerh.js";import"./redux-toolkit.esm-B5MMgn46.js";import"./index-Cet5XJi0.js";import"./index-DJWpyWfD.js";import"./polarAxisSelectors-Ij2nHsLp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4eRiPiZm.js";import"./index-CnUGVncs.js";import"./index-BtdtwX8E.js";import"./renderedTicksSlice-xLWAMBBT.js";import"./index-cHOTRa71.js";import"./fillDefinitions-CzSjeYJU.js";import"./CartesianChart-CoPowIr0.js";import"./chartDataContext-CRhsaI1Q.js";import"./CategoricalChart-B7JtOdWb.js";import"./getRadiusAndStrokeWidthFromDot-n_Vd0pWb.js";import"./Layer-W8iqyjF8.js";import"./Curve-DsVP91V9.js";import"./types-BevJxTxm.js";import"./step-DR8npLlW.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-c4lzS-p7.js";import"./dataEntryStyles-B0XxBCef.js";import"./Label-D3XCo9Qu.js";import"./Text-C-r00mcG.js";import"./ZIndexLayer-D6DtRyp7.js";import"./ActivePoints-BoeZlKYu.js";import"./Dot-By_heylg.js";import"./activeStyles-79tXKRH6.js";import"./useAnimationId-CX5rWjHS.js";import"./Symbols-89AZcgqL.js";import"./symbol-BhTYskvZ.js";import"./ErrorBarContext-C7Fny18E.js";import"./SetGraphicalItem-Dv8AzFS7.js";import"./ActiveShapeUtils-xzQkNYpt.js";import"./useEffectiveDataKey-BOH1ZbzN.js";import"./CartesianAxis-BPjNG-PL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-jlB6OyfI.js";import"./uniqBy-DDcNupk3.js";import"./iteratee-Bk8kqBBy.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
