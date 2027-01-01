import{r as f,R as e}from"./iframe-C0yMigBV.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DUmta7Kh.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BO7ZVEXd.js";import{C as k}from"./ComposedChart-CR3lYvwb.js";import{X as K}from"./XAxis-CczYDDd8.js";import{L as v}from"./Legend-D7iweVgd.js";import{B as a}from"./Bar-DakSOJ8i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./Label-Dzw2Fp7O.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DB1Tj4fT.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./axisSelectors-CBiY5ctr.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-a0qjUF0R.js";import"./tags-1ets24TJ.js";import"./Layer-NczUQ-fz.js";import"./types-DIk0F3-3.js";import"./getTicks-C-NR4bmf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-lGGQadOF.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./Symbols-CBH5VDC9.js";import"./symbol-CDcg3-ve.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-G2dOB9i7.js";import"./Rectangle-wo31XGi0.js";import"./useAnimationId-IrRleIZK.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./tooltipContext-CuPmiURw.js";import"./ErrorBarContext-DdPjB6-U.js";import"./activeRowSelectors-DoVknjMh.js";import"./activeStyles-SmXfNkIc.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./getZIndexFromUnknown-Bg3ozSIA.js";import"./useEffectiveDataKey-C_DxsYVK.js";import"./combineBarPosition-B4ICTXGM.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
