import{r as f,R as e}from"./iframe-B-uF-wJx.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BtPoWC3U.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BEpRwGy4.js";import{C as k}from"./ComposedChart-CyGiR2dA.js";import{X as K}from"./XAxis-Cu_Xva_M.js";import{L as v}from"./Legend-C0yZPfjk.js";import{B as a}from"./Bar-CqYWPR3G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Czughh5j.js";import"./get-DkFe6FfX.js";import"./Label-2MAp4-QO.js";import"./Text-Dm286XJw.js";import"./ZIndexLayer-D_65TuzC.js";import"./index-BilgLi2K.js";import"./index-CLxsFS5W.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BM37Ha8E.js";import"./redux-toolkit.esm-BTnKKgoa.js";import"./axisSelectors-R98-G32A.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BR8KsJ_m.js";import"./tags-1ets24TJ.js";import"./Layer-gwH-5kN2.js";import"./types-BkQw3Fdx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CRcD_9Kk.js";import"./index-CY0Kt1Ei.js";import"./index-ClD3C6Me.js";import"./RechartsWrapper-DcXV51UA.js";import"./index-BXP4hkV0.js";import"./fillDefinitions-DinXLPXi.js";import"./CartesianChart-DG_VhSij.js";import"./chartDataContext-BSMA2TOA.js";import"./CategoricalChart-D8GbXIGz.js";import"./Symbols-Cxt4iHYR.js";import"./symbol-Bqs9bgPy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BjyICNiQ.js";import"./Rectangle-D8BZZpz4.js";import"./useAnimationId-0L3ZWOVW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D0d5oSyD.js";import"./tooltipContext-Bq64JspU.js";import"./ErrorBarContext-D6C8IQDU.js";import"./activeStyles-m18c-ocS.js";import"./SetGraphicalItem-R4NfKKel.js";import"./getZIndexFromUnknown-Cp8UaQ-L.js";import"./useEffectiveDataKey-B5oGExmp.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
