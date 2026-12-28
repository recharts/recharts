import{r as f,R as e}from"./iframe-Csn-K9_6.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DWpHWlXJ.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DJvDNEjw.js";import{C as k}from"./ComposedChart-C6vewwcV.js";import{X as K}from"./XAxis-BQkIhLz_.js";import{L as v}from"./Legend-DRfUDnuo.js";import{B as a}from"./Bar-CPSN_rjp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./Label-D7Zeoa44.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Y7aZOmMz.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./axisSelectors-CtVsR7p-.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D-KUAxd3.js";import"./tags-1ets24TJ.js";import"./Layer-j6zdgyMk.js";import"./types-6T21v-O7.js";import"./getTicks-CtQvUR8m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-zIvkgIn-.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C6G9NFG6.js";import"./Rectangle-BJlwLFn9.js";import"./useAnimationId-DDslpo8V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./tooltipContext-kgMNyL1u.js";import"./ErrorBarContext-Cko8x3Tw.js";import"./activeRowSelectors-pMvfJJrW.js";import"./activeStyles-BYyenTz7.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./getZIndexFromUnknown-PtyOhGZZ.js";import"./useEffectiveDataKey-U-2-XE7f.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
