import{r as f,R as e}from"./iframe-BaRx6ZwK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ZMR7EMsE.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BN87_-2t.js";import{C as k}from"./ComposedChart-DonGi1Je.js";import{X as K}from"./XAxis-mI0sj2og.js";import{L as v}from"./Legend-C-xktQAz.js";import{B as a}from"./Bar-BRNkLSGs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./Label-dNitBKq2.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CJ9WkdAr.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./axisSelectors-DyIylT0q.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./types-BnsDMhmR.js";import"./getTicks-Bn41qLfT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-D_TIVfdx.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./Symbols-CI-Zi1gx.js";import"./symbol-pAyW8xjT.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BFN6GuGX.js";import"./Rectangle-B3i4Y1I9.js";import"./useAnimationId-DIS18GUB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./tooltipContext-CeqFnX09.js";import"./ErrorBarContext-Cja4CLCq.js";import"./activeRowSelectors-D9cAnaaS.js";import"./activeStyles-DFN_lzsr.js";import"./SetGraphicalItem-wfbPTRER.js";import"./getZIndexFromUnknown-CD-4HeXi.js";import"./useEffectiveDataKey-CyObeTNQ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
