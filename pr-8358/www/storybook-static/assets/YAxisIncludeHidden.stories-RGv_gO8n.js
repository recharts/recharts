import{r as f,R as e}from"./iframe-DNdzrKhj.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-hYjckEXQ.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CNA4Gl1E.js";import{C as k}from"./ComposedChart-DnedOfaS.js";import{X as K}from"./XAxis-C6LV7B6p.js";import{L as v}from"./Legend-C1F30AEh.js";import{B as a}from"./Bar-CcVZDoOR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ZBCpq4pS.js";import"./get-CjriyByo.js";import"./Label-DuS4YMnA.js";import"./Text-DJP2phQE.js";import"./ZIndexLayer-Bbmz5G9-.js";import"./index-CtmSW5oF.js";import"./index-Dl4SQqYe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-yECe7OPR.js";import"./redux-toolkit.esm-CccEhPY9.js";import"./axisSelectors-CPFKrqYT.js";import"./diverging-DJ6oKgXZ.js";import"./CartesianAxis-B5qa9Wyb.js";import"./Layer-ByTosTyH.js";import"./types-BMsdP9lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBDvl52h.js";import"./index-Bi7ONOiL.js";import"./index-u37dUSfL.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DPwkkq3y.js";import"./index-m3GXB2ul.js";import"./fillDefinitions-Bn21y1w3.js";import"./CartesianChart-Cvnw6_Vf.js";import"./chartDataContext-DWQWeNzh.js";import"./CategoricalChart-ocXCtci7.js";import"./Symbols-CXaQTq_Q.js";import"./symbol-BXn1GNAo.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-QI8U57lV.js";import"./uniqBy-Bvvr7_uB.js";import"./iteratee-DVHGosLD.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-CaNaJw-k.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B4RLCDas.js";import"./useAnimationId-5T8XxMA-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DQTSFVxb.js";import"./tooltipContext-BjlRooyA.js";import"./ErrorBarContext-x4651Olv.js";import"./activeStyles-7CchiulH.js";import"./SetGraphicalItem-C1Tm2U8t.js";import"./getZIndexFromUnknown-CxZ0mCHI.js";import"./useEffectiveDataKey-BldcjAv0.js";import"./omit-DRBAfTvV.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
