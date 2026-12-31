import{r as f,R as e}from"./iframe-z-N5FoTh.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DIyuiFSD.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C01ufXbS.js";import{C as k}from"./ComposedChart-dUjbhBHE.js";import{X as K}from"./XAxis-Cq2fogIG.js";import{L as v}from"./Legend-CQ7hsfs7.js";import{B as a}from"./Bar-CbhnBP15.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./Label-D0imgaHU.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CJxG_eJ2.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-D7S2SSTY.js";import"./index-daAmCX3d.js";import"./axisSelectors-Bcy7yY99.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D9PeAp4D.js";import"./tags-1ets24TJ.js";import"./Layer-CIpNfUEi.js";import"./types-Cj_bNAEi.js";import"./getTicks-Cl8N3B9a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BMOsw3sA.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./Symbols-BLfSDU5U.js";import"./symbol-CFBz9_fI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BzgRpWJx.js";import"./Rectangle-BP1uudaI.js";import"./useAnimationId-C5dYQlM4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./tooltipContext-CjJRIq4G.js";import"./ErrorBarContext-DysfarXS.js";import"./activeRowSelectors-DbTYm4nf.js";import"./activeStyles-B6VM__F-.js";import"./SetGraphicalItem-DlkcxE41.js";import"./getZIndexFromUnknown-D45gqrcY.js";import"./useEffectiveDataKey-XdPiB0hJ.js";import"./combineBarPosition-CyQiCsc_.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
