import{r as f,R as e}from"./iframe-xDBaokCP.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BtnD0pdr.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BrM1mO7F.js";import{C as k}from"./ComposedChart-CIErSCPf.js";import{X as K}from"./XAxis-DIameJdd.js";import{L as v}from"./Legend-xlATljG_.js";import{B as a}from"./Bar-CikLhQyH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-8__2qJ7N.js";import"./get-cmkoey9f.js";import"./Label-BDkBpRjV.js";import"./Text-CBcnwdOV.js";import"./ZIndexLayer-Dp1AD7sx.js";import"./index-CSPAqILl.js";import"./index-lLFH5vYP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-y5vIoozE.js";import"./redux-toolkit.esm-BxZuSM33.js";import"./axisSelectors-DFwpXvWA.js";import"./diverging-Umeuj8ys.js";import"./CartesianAxis-CTzruFJP.js";import"./Layer-Dm7-BIr7.js";import"./types-CwYUXJcI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B5Qmdeme.js";import"./index-DUsveqUC.js";import"./index-B_Drr7Vk.js";import"./RechartsWrapper-CFQwLCoz.js";import"./index-JA2y0-tk.js";import"./fillDefinitions-BVY1iMGE.js";import"./CartesianChart-DzXrqEz9.js";import"./chartDataContext-CYrRpDaa.js";import"./CategoricalChart-DYCc_6a4.js";import"./Symbols-x4-MlYZ7.js";import"./symbol-DaWlGG8K.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-5uhs3SNV.js";import"./uniqBy-Bsc-uHSd.js";import"./iteratee-B28bXiKO.js";import"./isArguments-Bym8ysrP.js";import"./dataEntryStyles-BnI4doyJ.js";import"./Rectangle-Bui4CZIZ.js";import"./useAnimationId-CYcau3ig.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ktgdE7WL.js";import"./tooltipContext-BnLTV9X2.js";import"./ErrorBarContext-83UWue5C.js";import"./activeStyles-D8FynWSc.js";import"./SetGraphicalItem-D_xU8PyW.js";import"./getZIndexFromUnknown-BbXs-2qS.js";import"./useEffectiveDataKey-DxiYPFkw.js";import"./useZoomAwareAnimation-C3uV5GXl.js";import"./omit-HN0tlbdO.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
