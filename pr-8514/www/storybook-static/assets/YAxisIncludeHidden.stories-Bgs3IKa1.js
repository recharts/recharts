import{r as f,R as e}from"./iframe-BY-iREL8.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-D0Q18cXE.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DWJwVw3x.js";import{C as k}from"./ComposedChart-_W1BRvXr.js";import{X as K}from"./XAxis-Bznp-rOV.js";import{L as v}from"./Legend-CGvz8NMQ.js";import{B as a}from"./Bar-DwyaVqOO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./Label-3s5u3DKH.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-it8dXnl7.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./axisSelectors-DKxacYqX.js";import"./diverging-ChUVg4ZN.js";import"./CartesianAxis-BLiVZy7X.js";import"./Layer-CV7l8J0l.js";import"./types-CDyfbEas.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-Bs7uQamf.js";import"./index-lkmwGu-q.js";import"./RechartsWrapper-CVSSc6go.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./Symbols-BcYxK7Qo.js";import"./symbol-CK_dTTBU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DEliQXf4.js";import"./uniqBy-DLqJ2uGx.js";import"./iteratee-D9gYN8c1.js";import"./isArguments-C7VSHx9T.js";import"./dataEntryStyles-C2iRDb4X.js";import"./Rectangle-Bmr198k-.js";import"./useAnimationId-CclqBAIZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./tooltipContext-eKzrByHM.js";import"./ErrorBarContext-BSqqxi5n.js";import"./activeStyles-C1_ayVYl.js";import"./SetGraphicalItem-c8D51SkF.js";import"./getZIndexFromUnknown-DYsyUjo2.js";import"./useEffectiveDataKey-vfvgQa3d.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./omit-Ck7Iz6M9.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
