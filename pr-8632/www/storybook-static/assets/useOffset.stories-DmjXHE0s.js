import{R as t}from"./iframe-zN14JrNE.js";import{w as p}from"./RechartsWrapper-CxyVY5Sf.js";import{R as a}from"./zIndexSlice-OhZdp9Nr.js";import{C as n}from"./ComposedChart-CUWkCOD7.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-CEqosu6a.js";import{X as d}from"./XAxis-6c-6Fx1r.js";import{Y as h}from"./YAxis-B14TZKBY.js";import{L as g}from"./Legend-C5uO-ezk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./axisSelectors-rvfV3LgQ.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./getRadiusAndStrokeWidthFromDot-BAWq7xhW.js";import"./Layer-CkSQeF9K.js";import"./Curve-D74xf04_.js";import"./types-s5GvO1EN.js";import"./step-GpkvzVNw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DBmrxtDl.js";import"./dataEntryStyles-DDDTDgOu.js";import"./Label-CMMhgTcs.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./ActivePoints-I8MpBU6a.js";import"./Dot-DmolsPIz.js";import"./activeStyles-D8KZ5dTW.js";import"./Symbols-CR5ovuny.js";import"./symbol-B0IPbJZN.js";import"./ErrorBarContext-C50I6CaZ.js";import"./SetGraphicalItem-C7be782Q.js";import"./ActiveShapeUtils-D9wc2kwz.js";import"./useEffectiveDataKey-CQ5H4exv.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},gt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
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
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,gt as __namedExportsOrder,ht as default};
