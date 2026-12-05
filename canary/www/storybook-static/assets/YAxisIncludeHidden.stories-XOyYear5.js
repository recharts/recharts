import{r as f,R as e}from"./iframe-nMiacrs8.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Dx_ICVhZ.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DmNif1nc.js";import{C as k}from"./ComposedChart-BUEH60D2.js";import{X as K}from"./XAxis-CwvxB25c.js";import{L as v}from"./Legend-B8-yqRAa.js";import{B as a}from"./Bar-pxcdWNFA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./Label-CysQ4fLE.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BCN89SJz.js";import"./redux-toolkit.esm-D_visZsY.js";import"./axisSelectors-DF6nGvTu.js";import"./diverging-D5zv6BWw.js";import"./CartesianAxis-CJN_j_W5.js";import"./Layer-COUlLs1Q.js";import"./types-ByY2ZBHu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DBxIDg8D.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./chartDataContext-BN-foa7Q.js";import"./CategoricalChart-By-hhAZN.js";import"./Symbols-CCT8z2H9.js";import"./symbol-CCArJhZR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dntldwse.js";import"./uniqBy-CIydOx1o.js";import"./iteratee-rDX0sJ-7.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-5N1G6fKS.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DNICVJya.js";import"./useAnimationId-D4fEngn0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iIiAWcXW.js";import"./tooltipContext-BtJZXa4Y.js";import"./ErrorBarContext-DEZTjdse.js";import"./activeStyles-DE-oLPhi.js";import"./SetGraphicalItem-Da3mBp-n.js";import"./getZIndexFromUnknown-Dymgx3Df.js";import"./useEffectiveDataKey-B_IjXCEy.js";import"./useZoomAwareAnimation-BUdmiq1U.js";import"./omit-D176ScrJ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
