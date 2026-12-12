import{R as t}from"./iframe-BqD3Cz8S.js";import{x as a}from"./RechartsWrapper-4xxS5bJ0.js";import{R as p}from"./zIndexSlice-BT736LKD.js";import{C as n}from"./ComposedChart-BwLxXBsu.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-luPjNLN0.js";import{X as l}from"./XAxis-CvOJbXGo.js";import{Y as h}from"./YAxis-DzKJmZZp.js";import{L as c}from"./Legend--eGo8dbW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Mr45pHNS.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CmVkt0mI.js";import"./redux-toolkit.esm-DO9D7BNY.js";import"./index-u2O-U2Xr.js";import"./index-B27iQVil.js";import"./polarAxisSelectors-HVCoTB7z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CypDg7ML.js";import"./index-B_bybSND.js";import"./renderedTicksSlice-DPWfFxKT.js";import"./index-CEGRpl4A.js";import"./fillDefinitions-7zB1LkLp.js";import"./CartesianChart-CC9aIdRz.js";import"./chartDataContext-lBal18WC.js";import"./CategoricalChart-2xeSgUqj.js";import"./getRadiusAndStrokeWidthFromDot-wuyH9rO8.js";import"./Layer-CKuN6Fus.js";import"./Curve-g_0_Zj04.js";import"./types-CsNTLv8Z.js";import"./step-Ccjtrk_G.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CYHLg0Ve.js";import"./dataEntryStyles-yqrzoCmw.js";import"./Label-BAiFco2W.js";import"./Text-mt3nj6pY.js";import"./ZIndexLayer-UdrwQaYC.js";import"./ActivePoints-D6rLy6Bx.js";import"./Dot-D68BuMdz.js";import"./activeStyles-D16icDjG.js";import"./Symbols-CPwe2z-R.js";import"./symbol-BTNMckjk.js";import"./ErrorBarContext-BYuZXFa2.js";import"./SetGraphicalItem-BPmvVYBw.js";import"./ActiveShapeUtils-CiBDMWWe.js";import"./useEffectiveDataKey-DNqSrBdt.js";import"./CartesianAxis-DzfA8ijp.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
