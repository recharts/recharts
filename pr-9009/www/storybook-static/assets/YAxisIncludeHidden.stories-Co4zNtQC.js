import{r as f,R as e}from"./iframe-TePIxSql.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DFLkgane.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-mXjMd11W.js";import{C as k}from"./ComposedChart-DasW_H1J.js";import{X as K}from"./XAxis-BSDS5UU6.js";import{L as v}from"./Legend-D_-8s3NX.js";import{B as a}from"./Bar-CTLap3vm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./Label-Cwa8APwi.js";import"./Text-Cza809Kh.js";import"./ZIndexLayer-CLqUXpql.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CoUNEuAt.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-BPnoGM86.js";import"./index-ClMsjAiF.js";import"./axisSelectors-Bl1Uvdyp.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-6xEcO28-.js";import"./tags-1ets24TJ.js";import"./Layer-BmT2zrpG.js";import"./types-Bx3wykIu.js";import"./getTicks-CNisimwa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CHCTk-FV.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BCnlLyFm.js";import"./Rectangle-jj8Ge-F5.js";import"./useAnimationId-DFCTbVkA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./tooltipContext-DWpJlWfi.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./activeRowSelectors-DQPNqsip.js";import"./activeStyles-BGV4sqyK.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./getZIndexFromUnknown-C7Yuaye2.js";import"./useEffectiveDataKey-CFL4MbsO.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
