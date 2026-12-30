import{r as f,R as e}from"./iframe-DZDrvK1Y.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-JbW6nS5I.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-M9ttmtYv.js";import{C as k}from"./ComposedChart-DFT77fG0.js";import{X as K}from"./XAxis-D7lev62a.js";import{L as v}from"./Legend-CUXSln-H.js";import{B as a}from"./Bar-BN8HAzQk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gZDdDty1.js";import"./get-DkFe6FfX.js";import"./Label-DdB4EfG3.js";import"./Text-Atd89saA.js";import"./ZIndexLayer-CTA7nHod.js";import"./index-DOAdxZIu.js";import"./index-CDhxNIcc.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-B_ptTlOF.js";import"./redux-toolkit.esm-DbR9P35n.js";import"./zoomAnimationRegistry-Dg4yrkfi.js";import"./renderedTicksSlice-Ciee5RmD.js";import"./index-BzggtNDS.js";import"./index-BsVsIUvO.js";import"./axisSelectors-DSyEGM1L.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BFhNJNHe.js";import"./tags-1ets24TJ.js";import"./Layer-QzFbAs49.js";import"./types-OF_kbAfo.js";import"./getTicks-Cr_BNLmP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-sJd4hLh1.js";import"./index-W3y_eYZb.js";import"./fillDefinitions-CMD7IYRc.js";import"./CartesianChart-O4Iez95R.js";import"./chartDataContext-Cca0MUUv.js";import"./CategoricalChart-CzmtS6_o.js";import"./Symbols-CgbP8c73.js";import"./symbol-hotfgpRx.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D4dlx2Ib.js";import"./Rectangle-CfhT5wHi.js";import"./useAnimationId-DOo5RkaZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DG7Y5s1H.js";import"./tooltipContext-D585smKD.js";import"./ErrorBarContext-DbgmGpPB.js";import"./activeRowSelectors-BXrhG8wd.js";import"./activeStyles-BPmpmTie.js";import"./SetGraphicalItem-BE9nfXjJ.js";import"./getZIndexFromUnknown-HfOsQzsc.js";import"./useEffectiveDataKey-BUxooJfo.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
