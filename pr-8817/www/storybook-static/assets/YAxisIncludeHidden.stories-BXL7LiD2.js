import{r as f,R as e}from"./iframe-D_xwhJzd.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BlylEHsc.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Ml2sXxYI.js";import{C as k}from"./ComposedChart-OBEogDZe.js";import{X as K}from"./XAxis-DJ2j8wc6.js";import{L as v}from"./Legend-C-kWNkxg.js";import{B as a}from"./Bar-C7F6QBE9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cy1AR6N7.js";import"./get-DkFe6FfX.js";import"./Label-BrUGeWUJ.js";import"./Text-DhsVUAgr.js";import"./ZIndexLayer-Dtr-4hTx.js";import"./index-DF7njhfL.js";import"./index-ChbpWzcJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DLEEf3Ov.js";import"./redux-toolkit.esm-zjbI3I_d.js";import"./axisSelectors-DBQKGx0e.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BTIV8mMa.js";import"./tags-1ets24TJ.js";import"./Layer-CqN2o7Ll.js";import"./types-BLT8LD7A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-A4YODRGJ.js";import"./index-CJO0VnDb.js";import"./index-4guEvfL3.js";import"./RechartsWrapper-Xb-iTo0V.js";import"./index-D83UqydG.js";import"./fillDefinitions-CfL5MHbr.js";import"./CartesianChart-CLqxz7cY.js";import"./chartDataContext-2rYW_uzN.js";import"./CategoricalChart-CBiA3Cr0.js";import"./Symbols-B_8xAZov.js";import"./symbol-CCgNOUat.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-WEzBXRAe.js";import"./Rectangle-DnWrhP4F.js";import"./useAnimationId-CgLdiVlg.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPkJ6ndH.js";import"./tooltipContext-C5LmOhXF.js";import"./ErrorBarContext-Dg7Uvc1r.js";import"./activeRowSelectors-C-lw6zt6.js";import"./activeStyles-CvmS7B6P.js";import"./SetGraphicalItem-C3UNZxN3.js";import"./getZIndexFromUnknown-CLJO1C9B.js";import"./useEffectiveDataKey-Ducxumi9.js";import"./zoomAnimationRegistry-CtgwYyWb.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
