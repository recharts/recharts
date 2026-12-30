import{r as f,R as e}from"./iframe-Cw3eybZn.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bj91qzSQ.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BqufBBMC.js";import{C as k}from"./ComposedChart-JxBMNoGw.js";import{X as K}from"./XAxis-BM9mfYuA.js";import{L as v}from"./Legend-CJaJ1J51.js";import{B as a}from"./Bar-BIusBsez.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./Label-Gi8qd8Vk.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-C883Fu3Q.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./axisSelectors-CvTRqI8b.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./Layer-Dw04Jrgs.js";import"./types-9uaMAelZ.js";import"./getTicks-CTflX2oY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./Rectangle-D-9czPkM.js";import"./useAnimationId-DVwRepP6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B38x4-An.js";import"./tooltipContext-CqZHzPly.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./activeRowSelectors-GYupsihl.js";import"./activeStyles-CoWeZqrH.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./getZIndexFromUnknown-DsFjSWcg.js";import"./useEffectiveDataKey-CbwlG9FR.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
