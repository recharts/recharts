import{r as f,R as e}from"./iframe-BUCaaPwV.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DX0_kuT_.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DhTIWN_q.js";import{C as k}from"./ComposedChart-CRDe7QbS.js";import{X as K}from"./XAxis-dm4lZsU9.js";import{L as v}from"./Legend-B1RJchj-.js";import{B as a}from"./Bar-C5_Dihl3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-IX_e05.js";import"./get-cmkoey9f.js";import"./Label-BxD6yuJn.js";import"./Text-nbccyvPv.js";import"./ZIndexLayer-Bz-3rI6H.js";import"./index-BaxmhJKU.js";import"./index-C7dgTIL3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BY038PlH.js";import"./redux-toolkit.esm-PMI8xjNM.js";import"./axisSelectors-DLpUDzzi.js";import"./diverging-CjJv0Pvn.js";import"./CartesianAxis-BgRe4vm_.js";import"./Layer-GAfpz1rX.js";import"./types-By6VhsdR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DldHbocl.js";import"./index-Cr3Wxoqe.js";import"./index-C9AsCQ_G.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CGEVyI3L.js";import"./index-B59ujjCG.js";import"./fillDefinitions-DvPuhSGg.js";import"./CartesianChart-qPCjrcs_.js";import"./chartDataContext-DDSeeurb.js";import"./CategoricalChart-C0woF-xG.js";import"./Symbols-5qe0FIQQ.js";import"./symbol-CTKvvtw8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bw4VBuTZ.js";import"./uniqBy-B6NfA7mP.js";import"./iteratee-B-oEC0wI.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CnvWZMMW.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-UlLxfJdQ.js";import"./useAnimationId-Br1QCPeJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-73ig06lN.js";import"./tooltipContext-MD7ufZPv.js";import"./ErrorBarContext-u7ewWb3i.js";import"./activeStyles-CjjQsZxQ.js";import"./SetGraphicalItem-BuUJ-Yta.js";import"./getZIndexFromUnknown-B1GvMyo7.js";import"./useEffectiveDataKey-Bu1JGuRw.js";import"./useZoomAwareAnimation-DcDDLgyI.js";import"./omit-CpbXuxKK.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
