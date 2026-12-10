import{R as t}from"./iframe-DdNTVySf.js";import{x as a}from"./RechartsWrapper-DDcnYx5T.js";import{R as p}from"./zIndexSlice-B75EmlFU.js";import{C as n}from"./ComposedChart-DABe_sxy.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BwH9dXWz.js";import{X as l}from"./XAxis-CC_E6ZTb.js";import{Y as h}from"./YAxis-CCONlRzD.js";import{L as c}from"./Legend-Sf4E-ui8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DWS6TQ7j.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./polarAxisSelectors-nyF1VozD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./getRadiusAndStrokeWidthFromDot-BRMccIrf.js";import"./Layer-CJYG2dm4.js";import"./Curve-RGQkZn57.js";import"./types--KO_cG4f.js";import"./step-NhWkRdQk.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CWtjqqtC.js";import"./dataEntryStyles-CWGipcp_.js";import"./Label-dP-Z6EDH.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./ActivePoints-CJiUnYfw.js";import"./Dot-CIIFl6qt.js";import"./activeStyles-Be80dC9R.js";import"./Symbols-DHwQ53Sh.js";import"./symbol-XaAd_tJ6.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./useEffectiveDataKey-BhwIma1g.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
