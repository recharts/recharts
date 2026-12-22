import{r as f,R as e}from"./iframe-YRojpZqR.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-zW7gn8JR.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C20P4L2e.js";import{C as k}from"./ComposedChart-CIRaA4kK.js";import{X as K}from"./XAxis-DI0j-jOY.js";import{L as v}from"./Legend-CrmCPaZn.js";import{B as a}from"./Bar-C0T0Fun6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-62OOc4tm.js";import"./get-DkFe6FfX.js";import"./Label-DiiYbg1x.js";import"./Text-Cm_kI-Yz.js";import"./ZIndexLayer-Cb1Gwljt.js";import"./index-LE_G74Dm.js";import"./index-DMtkOqsZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BB7oyKCT.js";import"./redux-toolkit.esm-DbPOJJUV.js";import"./axisSelectors-DV1nqNCS.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D8D1leHC.js";import"./tags-1ets24TJ.js";import"./Layer-Ddt4mTvE.js";import"./types-B9Giey3p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cq7MKuhQ.js";import"./index-DzwK9z8g.js";import"./index-C1EpU2z9.js";import"./RechartsWrapper-D6B26lYu.js";import"./index-BzNY-Tqq.js";import"./fillDefinitions-CCPPDIrh.js";import"./CartesianChart-DnGBX6H5.js";import"./chartDataContext-CU9qSJKX.js";import"./CategoricalChart-Cu4HRQIR.js";import"./Symbols-PTLpi4vb.js";import"./symbol-C1oZW_6V.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D8J8GxMT.js";import"./Rectangle-A3JtGdaI.js";import"./useAnimationId-lGFMVgfQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DADG7K7-.js";import"./tooltipContext-4hZiDydB.js";import"./ErrorBarContext-CjDlL4FN.js";import"./activeStyles-sHrhIgSt.js";import"./SetGraphicalItem-Blmfronm.js";import"./getZIndexFromUnknown-D6pjvrt8.js";import"./useEffectiveDataKey-Ce-kydxo.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
