import{r as f,R as e}from"./iframe-CmdtfSxF.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CDmAXNsM.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B7nHmp7F.js";import{C as k}from"./ComposedChart-CUhOkXfk.js";import{X as K}from"./XAxis-CrexkxJF.js";import{L as v}from"./Legend-DdwfPhi5.js";import{B as a}from"./Bar-C6m_jjtR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVLJ7KW.js";import"./get-DkFe6FfX.js";import"./Label-C46cvg88.js";import"./Text-BSHjffKa.js";import"./ZIndexLayer-D3G_kSRO.js";import"./index-BTuufi2k.js";import"./index-CjZI12ez.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BizYIE1U.js";import"./redux-toolkit.esm-BMxSG3Ts.js";import"./axisSelectors-BGnrHXj8.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D1ffiz9_.js";import"./tags-1ets24TJ.js";import"./Layer-hm_j8yyZ.js";import"./types-DcX7e7d_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-et7gj3Ru.js";import"./index-QAii66GR.js";import"./index-yLyu8Mwj.js";import"./RechartsWrapper-uIybAb9_.js";import"./index-iXW-eopO.js";import"./fillDefinitions-DLm6Myd-.js";import"./CartesianChart-BkCZBlbt.js";import"./chartDataContext-BB7Y6Hc5.js";import"./CategoricalChart-BGgzeeeF.js";import"./Symbols-D_6myWQq.js";import"./symbol-DeNbmQ_x.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BNB4xCN7.js";import"./Rectangle-DiyyIKK7.js";import"./useAnimationId-BIcXngWo.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJAdjzYj.js";import"./tooltipContext-wvIFaE2N.js";import"./ErrorBarContext-CCR3CXjG.js";import"./activeStyles-BBG0u_JV.js";import"./SetGraphicalItem-Mvv1sWG6.js";import"./getZIndexFromUnknown-xC0ssQkQ.js";import"./useEffectiveDataKey-BjnRQnnF.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
