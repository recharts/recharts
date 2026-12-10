import{r as f,R as e}from"./iframe-BPOODgmz.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CrP2vB6S.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BlYt9eHn.js";import{C as k}from"./ComposedChart-BIga8XDK.js";import{X as K}from"./XAxis-DEjPRR1-.js";import{L as v}from"./Legend-BU_vyfeZ.js";import{B as a}from"./Bar-B0KJP7-g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgtMOLgs.js";import"./get-DkFe6FfX.js";import"./Label-RKE626_T.js";import"./Text-BDg7HTaG.js";import"./ZIndexLayer-3ASnIYHI.js";import"./index-CvfDOQqi.js";import"./index-BG7qf0rN.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BHoyvu3A.js";import"./redux-toolkit.esm-PtC5G1W2.js";import"./axisSelectors-HZ_H9aZJ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CT_tH4qL.js";import"./tags-1ets24TJ.js";import"./Layer-B_DbbFgu.js";import"./types-D97O8a1d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-9NmmlWYl.js";import"./index-JXsaBE65.js";import"./index-Bohx0_Gj.js";import"./RechartsWrapper-CRNjvPSG.js";import"./index-CCpYP29O.js";import"./fillDefinitions-BkkzVkIJ.js";import"./CartesianChart-NijyUw9T.js";import"./chartDataContext-DCEmbElA.js";import"./CategoricalChart-Bp-QrdOv.js";import"./Symbols-B0KwUFPV.js";import"./symbol-CicmnZtq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Se6dqWQx.js";import"./Rectangle-CCtlPLyq.js";import"./useAnimationId-BsQT93zi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DcGWRvK0.js";import"./tooltipContext-B7KU8JIH.js";import"./ErrorBarContext-183pUUqT.js";import"./activeStyles-BInjQJAw.js";import"./SetGraphicalItem-SAXtzAhm.js";import"./getZIndexFromUnknown-C0L76jB1.js";import"./useEffectiveDataKey-C2U8LwSW.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
