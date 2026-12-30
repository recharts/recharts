import{r as f,R as e}from"./iframe-JM72F1Sa.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-E9cMDzmW.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B9GomPeq.js";import{C as k}from"./ComposedChart-BGxbValX.js";import{X as K}from"./XAxis-CJlrnCfv.js";import{L as v}from"./Legend-D2DEJlDh.js";import{B as a}from"./Bar-B-7MYT-c.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./Label-Dz5CpRWf.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DhOfJVBU.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./axisSelectors-BruZzWIN.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DS4gOFSz.js";import"./tags-1ets24TJ.js";import"./Layer-BSz83lEY.js";import"./types-BleA0igh.js";import"./getTicks-JOIZ3cNE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BoH10ey3.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./Symbols-DFJ-zIEU.js";import"./symbol-BmUZlZTm.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFqv3yfa.js";import"./Rectangle-Ccnhz6G8.js";import"./useAnimationId-CpEyv01l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./tooltipContext-BcE4Cimv.js";import"./ErrorBarContext-hT3hp6yE.js";import"./activeRowSelectors-DvqaHZPA.js";import"./activeStyles-B77PHig1.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./getZIndexFromUnknown-8Xwn62K2.js";import"./useEffectiveDataKey-BySj-hrB.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
