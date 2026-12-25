import{r as f,R as e}from"./iframe-Dzf52GVN.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CpU6HTYY.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-lLuRlu91.js";import{C as k}from"./ComposedChart-BvtooVe-.js";import{X as K}from"./XAxis-DpOss62N.js";import{L as v}from"./Legend-BzNB1iWE.js";import{B as a}from"./Bar-BEVd8bi1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cq8M0Ffl.js";import"./get-DkFe6FfX.js";import"./Label-BpYgSszX.js";import"./Text-BnjCLxAy.js";import"./ZIndexLayer-DvUVfLYb.js";import"./index-CE_sjjsF.js";import"./index-CxnY4Zdg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CEdLnJR3.js";import"./redux-toolkit.esm-EDx42SXt.js";import"./axisSelectors-DLniweCX.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BBYLvXYz.js";import"./tags-1ets24TJ.js";import"./Layer-ZlAxxRLA.js";import"./types-BWBClRGB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CUXYRhsW.js";import"./index-DYQLgf80.js";import"./index-C8-afU5-.js";import"./RechartsWrapper-DRPKwCAa.js";import"./index-CQ5oJLq8.js";import"./fillDefinitions-BNV8DS9A.js";import"./CartesianChart-DgrawDI0.js";import"./chartDataContext-BEBH-4v1.js";import"./CategoricalChart-UmFJkTst.js";import"./Symbols-DCbi5xyg.js";import"./symbol-By3DRZVP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-4qKKZxrR.js";import"./Rectangle-D2nbLjWx.js";import"./useAnimationId-27axDCfs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BZcDmbQ7.js";import"./tooltipContext-WOVvGjSk.js";import"./ErrorBarContext-DTLLBGCA.js";import"./activeRowSelectors-D5fOQbiN.js";import"./activeStyles-B8t27We2.js";import"./SetGraphicalItem-BdLFw4GC.js";import"./getZIndexFromUnknown-DuccCRgs.js";import"./useEffectiveDataKey-DcRq34iR.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
