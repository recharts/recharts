import{r as f,R as e}from"./iframe-wyeCW37-.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-COhrE0nA.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cy_hmm_g.js";import{C as k}from"./ComposedChart-NdIeoYlA.js";import{X as K}from"./XAxis-BaCIBWuf.js";import{L as v}from"./Legend-CWsIkdU7.js";import{B as a}from"./Bar-B1JBhTuf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DL_EkvYk.js";import"./get-DkFe6FfX.js";import"./Label-DthcoK8y.js";import"./Text-Ch2CeeJ-.js";import"./ZIndexLayer-DOszyqQ5.js";import"./index-BeBZtTbz.js";import"./index-DqcukBAV.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CayyG03-.js";import"./redux-toolkit.esm-BtR1lWhE.js";import"./zoomAnimationRegistry-BcpR06QC.js";import"./renderedTicksSlice-bZ132K_A.js";import"./index-FiB27ht_.js";import"./index-CNX64Nzp.js";import"./axisSelectors-DjFwaGto.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DAI-U96m.js";import"./tags-1ets24TJ.js";import"./Layer-Cl0xt6wk.js";import"./types-BhX68EiU.js";import"./getTicks-829hyBfr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Bui2_24A.js";import"./index-0bgKAvgt.js";import"./fillDefinitions-B-vL0c32.js";import"./CartesianChart-BAX7ZQD9.js";import"./chartDataContext-F6EGdVaq.js";import"./CategoricalChart-B4oMoKcL.js";import"./Symbols-RnRHEGpR.js";import"./symbol-BRgGqg6j.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CpXOlxtx.js";import"./Rectangle-0mH4qfXq.js";import"./useAnimationId-BUP979hT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CxAChotH.js";import"./tooltipContext-AZn4-fAd.js";import"./ErrorBarContext-BC17PUOb.js";import"./activeRowSelectors-C7oO_Hob.js";import"./activeStyles-DcfukKw3.js";import"./SetGraphicalItem-jt_aafCP.js";import"./getZIndexFromUnknown-DgUmpCSH.js";import"./useEffectiveDataKey-BKYWJRUs.js";import"./combineBarPosition-DlJPdYJt.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
