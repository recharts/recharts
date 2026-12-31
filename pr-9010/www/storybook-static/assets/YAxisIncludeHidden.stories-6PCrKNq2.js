import{r as f,R as e}from"./iframe-DOFXBUHC.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BOYoBhsd.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CRbPziY0.js";import{C as k}from"./ComposedChart-FRJKyxz0.js";import{X as K}from"./XAxis-CMHs6tXJ.js";import{L as v}from"./Legend-CKGXH0Kd.js";import{B as a}from"./Bar-VZIWwa-r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./Label-Baf5i-rt.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DXhPeylc.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./axisSelectors-Qg4Mp-0P.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bd6ttHxq.js";import"./tags-1ets24TJ.js";import"./Layer-CWz3nSCI.js";import"./types-ByodU_vx.js";import"./getTicks-BC1GB_En.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C3hf4TPu.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./Symbols-C8KMTkE2.js";import"./symbol-RmSAtndt.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B2aTvo1A.js";import"./Rectangle-DiIIumQ8.js";import"./useAnimationId-bDF2df1P.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./tooltipContext-ClQeWs49.js";import"./ErrorBarContext-bU43SUoB.js";import"./activeRowSelectors-B5QydLa5.js";import"./activeStyles-DpOhk2Cj.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./getZIndexFromUnknown-CzinfsGM.js";import"./useEffectiveDataKey-pxhFCUx2.js";import"./combineBarPosition-BzxoJvl7.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
