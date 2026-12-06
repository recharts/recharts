import{r as f,R as e}from"./iframe-DW526MEP.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Cp3wBVgi.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BuXOsYUm.js";import{C as k}from"./ComposedChart-dtXiHfIP.js";import{X as K}from"./XAxis-BHemFM5W.js";import{L as v}from"./Legend-CZeqmz_N.js";import{B as a}from"./Bar-D571wvja.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPQx-TT-.js";import"./get-cmkoey9f.js";import"./Label-StUx6drn.js";import"./Text-CoYT9cqG.js";import"./ZIndexLayer-8McWmhTy.js";import"./index-DWPBd3i-.js";import"./index-Cy0wBl3y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CXHM-IUH.js";import"./redux-toolkit.esm-0De43w1e.js";import"./axisSelectors-Dbmecuay.js";import"./diverging-CoGO5YnL.js";import"./CartesianAxis-G5TACg_m.js";import"./Layer-CRiwPzwz.js";import"./types-Dmrlnlkv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bwHkRj0d.js";import"./index-CYYu7S4W.js";import"./index-Dv7npdy9.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-YBpA41H_.js";import"./index-CsrZZ_zF.js";import"./fillDefinitions-BFQqTcMD.js";import"./CartesianChart-Djvb03Fq.js";import"./chartDataContext-B4WNEP4W.js";import"./CategoricalChart-CQeJqlfL.js";import"./Symbols-Bg34TerX.js";import"./symbol-zCgG2tcX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BVC67vtK.js";import"./uniqBy-BkoGgXu1.js";import"./iteratee-BPRxDx8f.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BPHk6Qbq.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-AsLuRiz9.js";import"./useAnimationId-BV59BaLP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DGSU0Jes.js";import"./tooltipContext-fJ0W9F6H.js";import"./ErrorBarContext-C_KDgTYM.js";import"./activeStyles-DYhY8xvU.js";import"./SetGraphicalItem-BWxDUOSB.js";import"./getZIndexFromUnknown-CzzOT37R.js";import"./useEffectiveDataKey-BLLfRAuF.js";import"./useZoomAwareAnimation-D9s8jrA5.js";import"./omit-CaqZo9un.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
