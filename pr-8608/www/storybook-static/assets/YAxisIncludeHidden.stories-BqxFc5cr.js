import{r as f,R as e}from"./iframe-ClfZGAGh.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ia1be_9Y.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DzENNL4S.js";import{C as k}from"./ComposedChart-C1nAIbT1.js";import{X as K}from"./XAxis-DCjGjlyK.js";import{L as v}from"./Legend-DfDOOqJ8.js";import{B as a}from"./Bar-BLBXhdT2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DZoHM_QC.js";import"./get-DkFe6FfX.js";import"./Label-D_6lcXmE.js";import"./Text-QHAWJGml.js";import"./ZIndexLayer-B08esXM-.js";import"./index--vDfkxhL.js";import"./index-BaLTIQJe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DL9zz0kC.js";import"./redux-toolkit.esm-BylWotDw.js";import"./axisSelectors-D6JpzjkB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DLsZwyxR.js";import"./tags-1ets24TJ.js";import"./Layer-D3LppnWB.js";import"./types-BFL--gMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLhop1xE.js";import"./index-BsiJjJfG.js";import"./index-BSFR9wmR.js";import"./RechartsWrapper-BPh3g9zC.js";import"./index-Bm7DGHMG.js";import"./fillDefinitions-BVFAy2S9.js";import"./CartesianChart-CMrkHmmG.js";import"./chartDataContext-DbOyPIln.js";import"./CategoricalChart-D1bJuJK8.js";import"./Symbols-CdMWOvUM.js";import"./symbol-DczwyY8m.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-VkQ1aJIR.js";import"./Rectangle-DpdmFUo9.js";import"./useAnimationId-4aAS0O00.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BSWFCS3p.js";import"./tooltipContext-CjjUuL1O.js";import"./ErrorBarContext-DLeIDzIf.js";import"./activeStyles-WEVo2V_H.js";import"./SetGraphicalItem-DoDjfM1g.js";import"./getZIndexFromUnknown-DLVHOSjD.js";import"./useEffectiveDataKey-C0CJACFE.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
