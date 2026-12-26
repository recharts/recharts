import{r as f,R as e}from"./iframe-B5wG1DGO.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BdgW7t21.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BM200zDc.js";import{C as k}from"./ComposedChart-BUOSs-hr.js";import{X as K}from"./XAxis-C8Db6NYA.js";import{L as v}from"./Legend-ZmSciK_b.js";import{B as a}from"./Bar-vkVi59N3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaSANxdI.js";import"./get-DkFe6FfX.js";import"./Label-CaNWQqC0.js";import"./Text-eWp_mWh1.js";import"./ZIndexLayer-BSNLlyjO.js";import"./index-Qhu_1pLA.js";import"./index-bUMrhyZ4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BXQ1dtKL.js";import"./redux-toolkit.esm-BtOZLqQ0.js";import"./axisSelectors-CKO7CUbO.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-35m535Pc.js";import"./tags-1ets24TJ.js";import"./Layer-BPxUxepr.js";import"./types-6k351zsd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C36e-KjR.js";import"./index-CBsBZjPB.js";import"./index-D1_TVXRM.js";import"./RechartsWrapper-CL9iIAay.js";import"./index-BOrYv3rA.js";import"./fillDefinitions-CcG4_QtB.js";import"./CartesianChart-D29VpMv5.js";import"./chartDataContext-CieJVtGw.js";import"./CategoricalChart-CEIAQh29.js";import"./Symbols-Ba0r_Io5.js";import"./symbol-Ditm2VKR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DO9xqNSu.js";import"./Rectangle-BNDZEr_s.js";import"./useAnimationId-CAkIchYa.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-zKj-fEko.js";import"./tooltipContext-C-zHGUk2.js";import"./ErrorBarContext-BQhomEbq.js";import"./activeStyles-CyAFJtGg.js";import"./SetGraphicalItem-B2v-n5Ay.js";import"./getZIndexFromUnknown-C-VZTr2l.js";import"./useEffectiveDataKey-DGa-17PP.js";import"./zoomAnimationRegistry-CHBHgBrD.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
