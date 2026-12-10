import{R as t}from"./iframe-ldjPnwNq.js";import{x as a}from"./RechartsWrapper-Ba7cQe77.js";import{R as p}from"./zIndexSlice-CWQVzUn_.js";import{C as n}from"./ComposedChart-Dx5BLwMM.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DMBiomki.js";import{X as l}from"./XAxis-CCF_5ISb.js";import{Y as h}from"./YAxis-v_ILPV-j.js";import{L as c}from"./Legend-ChZ2aB-1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DW9HruWU.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CFI8MmCU.js";import"./redux-toolkit.esm-DtO8tgaf.js";import"./index-Dh90MEeP.js";import"./index-CnU6H8kL.js";import"./polarAxisSelectors-i1qbfnA6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CxtBWinF.js";import"./index-wfjthjH1.js";import"./renderedTicksSlice-BSRKYl-a.js";import"./index-CBfr3y_q.js";import"./fillDefinitions-Dc0Kj2qs.js";import"./CartesianChart-C7vC4TdO.js";import"./chartDataContext-qoYZSvFz.js";import"./CategoricalChart-BvxC1sVT.js";import"./getRadiusAndStrokeWidthFromDot-K_SjO8Yk.js";import"./Layer-QFGgiNib.js";import"./Curve-CgmxUmQT.js";import"./types-BUFIA0AC.js";import"./step-C7IFWB76.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DYwXXcKC.js";import"./dataEntryStyles-c-ww71Vp.js";import"./Label-D8LhKZx9.js";import"./Text-nxFVkRxN.js";import"./ZIndexLayer-BeBUciP3.js";import"./ActivePoints-DGhu5a-3.js";import"./Dot-j4MArDmQ.js";import"./activeStyles-DbcIcb2v.js";import"./Symbols--cqTL8Yj.js";import"./symbol-CW74eO6a.js";import"./ErrorBarContext-NpFihdG5.js";import"./SetGraphicalItem-DhMgD5cS.js";import"./ActiveShapeUtils--FEi1-7u.js";import"./useEffectiveDataKey-CVhXjqrT.js";import"./CartesianAxis-BWC08kmg.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
