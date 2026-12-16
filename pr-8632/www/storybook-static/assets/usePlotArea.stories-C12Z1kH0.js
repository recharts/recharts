import{R as t}from"./iframe-zN14JrNE.js";import{x as a}from"./RechartsWrapper-CxyVY5Sf.js";import{R as p}from"./zIndexSlice-OhZdp9Nr.js";import{C as n}from"./ComposedChart-CUWkCOD7.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CEqosu6a.js";import{X as l}from"./XAxis-6c-6Fx1r.js";import{Y as h}from"./YAxis-B14TZKBY.js";import{L as c}from"./Legend-C5uO-ezk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./axisSelectors-rvfV3LgQ.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./getRadiusAndStrokeWidthFromDot-BAWq7xhW.js";import"./Layer-CkSQeF9K.js";import"./Curve-D74xf04_.js";import"./types-s5GvO1EN.js";import"./step-GpkvzVNw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DBmrxtDl.js";import"./dataEntryStyles-DDDTDgOu.js";import"./Label-CMMhgTcs.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./ActivePoints-I8MpBU6a.js";import"./Dot-DmolsPIz.js";import"./activeStyles-D8KZ5dTW.js";import"./Symbols-CR5ovuny.js";import"./symbol-B0IPbJZN.js";import"./ErrorBarContext-C50I6CaZ.js";import"./SetGraphicalItem-C7be782Q.js";import"./ActiveShapeUtils-D9wc2kwz.js";import"./useEffectiveDataKey-CQ5H4exv.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
