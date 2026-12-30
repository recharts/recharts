import{r as f,R as e}from"./iframe-BS2xPZAd.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D0gf0i6c.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-1iJAenVc.js";import{C as k}from"./ComposedChart-BixBO5C9.js";import{X as K}from"./XAxis-DgfbMA2w.js";import{L as v}from"./Legend-BRJr3rL2.js";import{B as a}from"./Bar-CDhkBiAs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdOMSJ0m.js";import"./get-DkFe6FfX.js";import"./Label-UrFlOWr3.js";import"./Text-D60c4nHR.js";import"./ZIndexLayer-Bc9hRtBv.js";import"./index-CQO33So0.js";import"./index-tHDsWRb5.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DsXZFJ4C.js";import"./redux-toolkit.esm-C2Vurz1g.js";import"./zoomAnimationRegistry-Bv-f4fJr.js";import"./renderedTicksSlice-U3ny0jsf.js";import"./index-C0f96lGl.js";import"./index-DK_Q4Hw2.js";import"./axisSelectors-DVh4OuFv.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-jPu4gPbD.js";import"./tags-1ets24TJ.js";import"./Layer-cwwM15BN.js";import"./types-1vaV77eC.js";import"./getTicks-B-oyfCei.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-B-1nyQOu.js";import"./index-DkdpiFMR.js";import"./fillDefinitions-C9sHCual.js";import"./CartesianChart-D1B5SC_g.js";import"./chartDataContext-Cu93LmI0.js";import"./CategoricalChart-DFSxJ1Dd.js";import"./Symbols-DpSkTYQH.js";import"./symbol-BsFfYA3y.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DEC-l41q.js";import"./Rectangle-DkOiXVk3.js";import"./useAnimationId-C4DTpbeN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-rkUyg4_w.js";import"./tooltipContext-CXWIKT2S.js";import"./ErrorBarContext-DEY-esoP.js";import"./activeRowSelectors-Dsx0O6kY.js";import"./activeStyles-GDi7fFNA.js";import"./SetGraphicalItem-E6PJoDI6.js";import"./getZIndexFromUnknown-Du1bXBGV.js";import"./useEffectiveDataKey-C8TCUWBJ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
