import{r as f,R as e}from"./iframe-De6ixBlQ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C6sHfNvN.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CPUpv7mz.js";import{C as k}from"./ComposedChart-Cr-HCLym.js";import{X as K}from"./XAxis-CuocypRp.js";import{L as v}from"./Legend-BRxZHfiv.js";import{B as a}from"./Bar-D0cndDdM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./Label-CR2EuxdA.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./axisSelectors-CIJ_M7Ag.js";import"./diverging-tr8OMB99.js";import"./CartesianAxis-D3BxLFpk.js";import"./Layer-CXOHQknq.js";import"./types-7n56HYB-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BGaVVsOx.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-7k8_NsA6.js";import"./uniqBy-DbYN9fc3.js";import"./iteratee-DBHIDl8b.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-D6fFmwbe.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CS-BDfMF.js";import"./useAnimationId-CacLCVJo.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./tooltipContext-CEoI78TW.js";import"./ErrorBarContext-f7iQY3YH.js";import"./activeStyles-CWYsPoZO.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./getZIndexFromUnknown-JgnbhPw2.js";import"./useEffectiveDataKey-Det62Cri.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./omit-CrSt71_6.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
