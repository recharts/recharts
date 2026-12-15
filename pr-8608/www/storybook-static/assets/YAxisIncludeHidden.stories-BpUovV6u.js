import{r as f,R as e}from"./iframe-COvHCc2O.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CWYAKWWV.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CGwjEtv_.js";import{C as k}from"./ComposedChart-Ci-e5xQ6.js";import{X as K}from"./XAxis-CyB2FqKv.js";import{L as v}from"./Legend-CPUo2zFv.js";import{B as a}from"./Bar-BRb0Ztyz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C11nWdAW.js";import"./get-DkFe6FfX.js";import"./Label-CeNdlwLb.js";import"./Text-gQ-ASo_x.js";import"./ZIndexLayer-Cm56qJDy.js";import"./index-Le_vEhfW.js";import"./index-C9ctbiCR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CDUO1IaN.js";import"./redux-toolkit.esm-Ci3mg4j7.js";import"./axisSelectors-DHSFPy4x.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cz_2AWCN.js";import"./tags-1ets24TJ.js";import"./Layer-BhF1jnMq.js";import"./types-DTpymSEM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BrXRBt02.js";import"./index-BAl1ieAH.js";import"./index-CgHmQgLz.js";import"./RechartsWrapper-CkxRprPD.js";import"./index-C11kW9z5.js";import"./fillDefinitions-DerFioMM.js";import"./CartesianChart-DfyTwsjJ.js";import"./chartDataContext-BxtHrCAN.js";import"./CategoricalChart-BQSpzubN.js";import"./Symbols-B6-cm_g-.js";import"./symbol-BK5Ivqau.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cc_I-tb-.js";import"./Rectangle-AuvNObVO.js";import"./useAnimationId-B4BJ9g9K.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-RDbIeMvZ.js";import"./tooltipContext-_r31EeLj.js";import"./ErrorBarContext-BsRAGUqL.js";import"./activeStyles-Su-J3YcR.js";import"./SetGraphicalItem-B7hLF6LH.js";import"./getZIndexFromUnknown-CBpJa8FZ.js";import"./useEffectiveDataKey-Cvqt_JPz.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
