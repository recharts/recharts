import{r as f,R as e}from"./iframe-CRrtfLb2.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BuPeFTcG.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DTennfb0.js";import{C as k}from"./ComposedChart-CMQRHV5q.js";import{X as K}from"./XAxis-C2XqqMvF.js";import{L as v}from"./Legend-BYe7gS-9.js";import{B as a}from"./Bar-BBDQs33x.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./Label-D_JyEHev.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./axisSelectors-BbN-aiTN.js";import"./diverging-BJ9xiaff.js";import"./CartesianAxis-BWyYVp5_.js";import"./Layer-DX22OSDY.js";import"./types-LHbqd5Q6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BkrK1w_b.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C0mbc2iN.js";import"./uniqBy-DEWK_Qep.js";import"./iteratee-ysgXis6-.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CfZiWsmZ.js";import"./useAnimationId-sW8ssOqG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./tooltipContext-Ds2VE1H3.js";import"./ErrorBarContext-ye2If_3x.js";import"./activeStyles-yGRqoWaX.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./getZIndexFromUnknown-DjJ7Qiw7.js";import"./useEffectiveDataKey-CnDZGNm2.js";import"./omit-D8Lu2Mmg.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
