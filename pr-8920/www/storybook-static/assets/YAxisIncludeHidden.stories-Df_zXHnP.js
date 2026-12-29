import{r as f,R as e}from"./iframe-CE30wJkH.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-yheFwncj.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CuoRFupd.js";import{C as k}from"./ComposedChart-C2eieBCO.js";import{X as K}from"./XAxis-BStF43uH.js";import{L as v}from"./Legend-BI0UetR0.js";import{B as a}from"./Bar-DUReDQcW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./Label-Dluf6l4j.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DQWU9V8a.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./axisSelectors-Cx7lOYIG.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-sSt89M5M.js";import"./tags-1ets24TJ.js";import"./Layer-BhrmgyQm.js";import"./types-cMXtuxtn.js";import"./getTicks-BfTHXF8L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Y5_v8o-6.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./Symbols-Mfjcyrc2.js";import"./symbol-DBs44IHy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C0yoUv24.js";import"./Rectangle-CetDW_1Z.js";import"./useAnimationId-lZQrHqcO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BIv2KQd5.js";import"./tooltipContext-D7V8lf8i.js";import"./ErrorBarContext-B6hxXpUJ.js";import"./activeRowSelectors-BMsfQwEA.js";import"./activeStyles-D8o_A5o8.js";import"./SetGraphicalItem-Ds5jCRUz.js";import"./getZIndexFromUnknown-B4_DMpv5.js";import"./useEffectiveDataKey-BP8LuezO.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
