import{r as f,R as e}from"./iframe-DWikqvmp.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DtKWdtWg.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DTNGBHVI.js";import{C as k}from"./ComposedChart-B-CiJ02F.js";import{X as K}from"./XAxis-A2qswzEs.js";import{L as v}from"./Legend-DQL8AOWB.js";import{B as a}from"./Bar-Bf07HIdX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./Label-CUnUZJzX.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./redux-toolkit.esm-UewDMam7.js";import"./axisSelectors-DZj-33KK.js";import"./diverging-CX9D6-2W.js";import"./CartesianAxis-DUGVrRdo.js";import"./Layer-vd2ArqB9.js";import"./types-DIDYRyH8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-CxzLPvWJ.js";import"./index-oJHWqKnp.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BuKqe1bu.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./Symbols-CUoyEaoD.js";import"./symbol-CaHCjlsF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CqgERjH4.js";import"./uniqBy-Ba6O1dPx.js";import"./iteratee-ANRC2gm5.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-YWzxg0X7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B476fiNh.js";import"./useAnimationId-DB5S-xQy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./tooltipContext-BdLAD1CC.js";import"./ErrorBarContext-Df0aJK2F.js";import"./activeStyles-DrPRUpKO.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./getZIndexFromUnknown-Cfx4cTST.js";import"./useEffectiveDataKey-Bl8AueY1.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./omit-BEoH_8AR.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
