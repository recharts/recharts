import{r as f,R as e}from"./iframe-DzthBYZt.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Bnw6z-9p.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BEpJov5u.js";import{C as k}from"./ComposedChart-CZ2oEr3X.js";import{X as K}from"./XAxis-C5h9vJdy.js";import{L as v}from"./Legend-C7x4NnFl.js";import{B as a}from"./Bar-DHJQgJYV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEfT8M9a.js";import"./get-cmkoey9f.js";import"./Label-OzVVxp-9.js";import"./Text-pChCL-5H.js";import"./ZIndexLayer-9IUZRBY8.js";import"./index-U0l50YLF.js";import"./index-nwW05rAR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5W6divV.js";import"./redux-toolkit.esm-BoAbQbWW.js";import"./axisSelectors-kXjGN2da.js";import"./diverging-YqNElM9u.js";import"./CartesianAxis-Dxt3Zv5Q.js";import"./Layer-BDfba7Jl.js";import"./types-BR4bX9PV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CuyLe65h.js";import"./index-CHKmP4QD.js";import"./index-t71xcHn0.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-L3CfS_7R.js";import"./index-C54fTeh5.js";import"./fillDefinitions-DnYplCGu.js";import"./CartesianChart-1MCK8zFq.js";import"./chartDataContext-iCkPeVZm.js";import"./CategoricalChart-Cu4Sg0AW.js";import"./Symbols-Dj-3AmvY.js";import"./symbol-dqbUL8g-.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bc5NWcT1.js";import"./uniqBy-C5qLi-Lm.js";import"./iteratee-CypAb78U.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BRNI2Jq9.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BoNLafyH.js";import"./useAnimationId-B8S2grig.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CikYXIG_.js";import"./tooltipContext-CFnWu5TX.js";import"./ErrorBarContext-CoIu-NXk.js";import"./activeStyles-DXuYBkWN.js";import"./SetGraphicalItem-CKV0fRzz.js";import"./getZIndexFromUnknown-BAFJXTDe.js";import"./useEffectiveDataKey-CR5Up-rh.js";import"./useZoomAwareAnimation-uP-bc0gK.js";import"./omit--yQJV-ka.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
