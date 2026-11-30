import{r as f,R as e}from"./iframe-DPZ7261C.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CKS82LtM.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ClFFxSep.js";import{C as k}from"./ComposedChart-DuBLGpjy.js";import{X as K}from"./XAxis-5hOOxY2A.js";import{L as v}from"./Legend-P6-dduCl.js";import{B as a}from"./Bar-Cfe_ZA8O.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./Label-BatKWQrk.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./axisSelectors-BQFU3JT-.js";import"./diverging-WUUfLezB.js";import"./CartesianAxis-r5rq4IJl.js";import"./Layer-CXWtDzVy.js";import"./types-D3v6C0vl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-GE5QqDRN.js";import"./index-BisMcsd8.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-IMUyoUwK.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-m4tQddR4.js";import"./uniqBy-CcTGGd3v.js";import"./iteratee-BVkydvKX.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DEOOroUZ.js";import"./useAnimationId-CQOQthIh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./tooltipContext-AM3X0Zom.js";import"./ErrorBarContext-BtmpYc33.js";import"./activeStyles-Cn-22yhV.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./getZIndexFromUnknown-9WNAY1GR.js";import"./useEffectiveDataKey-BDd8J9w0.js";import"./omit-AOB8q0Hb.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
