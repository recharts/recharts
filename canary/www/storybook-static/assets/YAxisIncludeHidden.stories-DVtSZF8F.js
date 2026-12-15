import{r as f,R as e}from"./iframe-ClX35Nu5.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DK6anhk5.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CUJE7nsN.js";import{C as k}from"./ComposedChart-_8_SzoJe.js";import{X as K}from"./XAxis-BKoI_e0d.js";import{L as v}from"./Legend-4V_tPMo-.js";import{B as a}from"./Bar-BIT5Siyv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlwifkcA.js";import"./get-DkFe6FfX.js";import"./Label-DW3k57zF.js";import"./Text-DxwfobxP.js";import"./ZIndexLayer-BIpvPnBj.js";import"./index-BeswcyzT.js";import"./index-Ds1Dnrj7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZeHLFMu.js";import"./redux-toolkit.esm-CacGhokq.js";import"./axisSelectors-BlwzMN7F.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DeejLAoV.js";import"./tags-1ets24TJ.js";import"./Layer-C6C8hmBo.js";import"./types-Tc-MF5n4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CrZcw6wH.js";import"./index-CdQuslZb.js";import"./index-iN5nJ9rG.js";import"./RechartsWrapper-C_f3Af8f.js";import"./index-rQt431HZ.js";import"./fillDefinitions-CvjMGEQC.js";import"./CartesianChart-DbeFDeVg.js";import"./chartDataContext-B-_r-Vbc.js";import"./CategoricalChart-DbLeSSUK.js";import"./Symbols-BSfMVZMt.js";import"./symbol-tmM5dlMv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CqNdPkrd.js";import"./Rectangle-tg0fhyje.js";import"./useAnimationId-pU69YRhs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DYUQDpCg.js";import"./tooltipContext-CvOdq71f.js";import"./ErrorBarContext-DjGroCCy.js";import"./activeStyles-CImhq_E_.js";import"./SetGraphicalItem-DJLPo_qJ.js";import"./getZIndexFromUnknown-Cyh0Q_EW.js";import"./useEffectiveDataKey-CArB_Ujp.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
