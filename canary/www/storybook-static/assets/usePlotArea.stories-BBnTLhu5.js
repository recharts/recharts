import{R as t}from"./iframe-Dg0OApze.js";import{x as a}from"./RechartsWrapper-5RbGqPKw.js";import{R as p}from"./zIndexSlice-K0e7cwq9.js";import{C as n}from"./ComposedChart-DxMf4MlY.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-B56RSl92.js";import{X as l}from"./XAxis-OHt9ZkEA.js";import{Y as h}from"./YAxis-CaSp2JFR.js";import{L as c}from"./Legend-CFTYmxYO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvkwHEoc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BLsVK6oK.js";import"./redux-toolkit.esm-CcrmWfre.js";import"./index-5jeKbfy6.js";import"./index-DxA36lmE.js";import"./polarAxisSelectors-vhUwg9tu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BvnJW12I.js";import"./index-DvGm2h5c.js";import"./renderedTicksSlice-CkcYixV_.js";import"./index-Di9YHrPk.js";import"./fillDefinitions-CUXPHaAd.js";import"./CartesianChart-BuoCHduU.js";import"./chartDataContext-IXq7Ngsx.js";import"./CategoricalChart-Dl1KU4pe.js";import"./getRadiusAndStrokeWidthFromDot-DiH2VZj2.js";import"./Layer-BUFgwAk8.js";import"./Curve-B65qKMTI.js";import"./types-B1duOLJz.js";import"./step-exf79UAw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BNvEOK4Y.js";import"./dataEntryStyles-bnCIzMVH.js";import"./Label-CgCHfKc1.js";import"./Text-ubYeNoFw.js";import"./ZIndexLayer-DZBLlcah.js";import"./ActivePoints-C1uGrU3B.js";import"./Dot-4LyMEdVD.js";import"./activeStyles-1MI0pOWu.js";import"./Symbols--h7SfNVf.js";import"./symbol-CMbEtWjJ.js";import"./ErrorBarContext-CRyUcWrZ.js";import"./SetGraphicalItem-Ch5O3nDd.js";import"./ActiveShapeUtils-CLDnqAnM.js";import"./useEffectiveDataKey-D9rj4eJT.js";import"./CartesianAxis-CCd7O-4U.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
