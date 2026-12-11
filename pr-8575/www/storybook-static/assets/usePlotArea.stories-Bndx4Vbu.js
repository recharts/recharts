import{R as t}from"./iframe-4f-HFhlM.js";import{x as a}from"./RechartsWrapper-u5kpO-su.js";import{R as p}from"./zIndexSlice-drPmQnrg.js";import{C as n}from"./ComposedChart-BLS2Aus0.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BNRX8ri6.js";import{X as l}from"./XAxis-og0b5jSx.js";import{Y as h}from"./YAxis-DOgKh653.js";import{L as c}from"./Legend-DfiSNTg0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DacfeUZu.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DmtGRrY-.js";import"./redux-toolkit.esm-BsJcpSxt.js";import"./index-CeGp_-pT.js";import"./index-DX-ld6XH.js";import"./polarAxisSelectors-QV0CrjkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VGCAuFiR.js";import"./index-93QH3YGy.js";import"./renderedTicksSlice-DtNMbEC3.js";import"./index-CksMd-09.js";import"./fillDefinitions-B1tpgbHE.js";import"./CartesianChart-BsiS_Jj5.js";import"./chartDataContext-C19MtRPO.js";import"./CategoricalChart-Drz8Ce9c.js";import"./getRadiusAndStrokeWidthFromDot-DCMaNEYD.js";import"./Layer-D_1A07Nk.js";import"./Curve-2kKnA95A.js";import"./types-B5wgVtcJ.js";import"./step-B4oZuCXq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DZpUzi2C.js";import"./dataEntryStyles-DYKNxdkM.js";import"./Label-BiFEraMA.js";import"./Text-D71TzYZQ.js";import"./ZIndexLayer-D-TJMJ-r.js";import"./ActivePoints-DPb5-0ob.js";import"./Dot-BerVss0g.js";import"./activeStyles-D2t55v_i.js";import"./Symbols-DXj4VI75.js";import"./symbol-joxTVR-o.js";import"./ErrorBarContext-R14U8pdj.js";import"./SetGraphicalItem-DII3n6sf.js";import"./ActiveShapeUtils-BsghpWA3.js";import"./useEffectiveDataKey-DEsdYQ8Y.js";import"./CartesianAxis-DLWd-Zt-.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
