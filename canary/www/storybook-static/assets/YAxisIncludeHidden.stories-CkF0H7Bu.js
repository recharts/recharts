import{r as f,R as e}from"./iframe-DIl9x_0W.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Db8itNIA.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B1EHXo1A.js";import{C as k}from"./ComposedChart-CINizHxm.js";import{X as K}from"./XAxis-BXKdTZan.js";import{L as v}from"./Legend-RPwXGJvT.js";import{B as a}from"./Bar-DFoONxCA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B_faX1_J.js";import"./get-cmkoey9f.js";import"./Label-CWWEpB2N.js";import"./Text-BcijOah4.js";import"./ZIndexLayer-D-xA7LfO.js";import"./index-B9j--xHa.js";import"./index-fGk-36LF.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-8CjQevm7.js";import"./redux-toolkit.esm-v3OQ3olF.js";import"./axisSelectors-BmrgqjG8.js";import"./diverging-BB83BF_-.js";import"./CartesianAxis-RBkc6eFN.js";import"./Layer-BZ33bfBi.js";import"./types-DJFgen4X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CEJNwJ2Y.js";import"./index-DlJi0wPg.js";import"./index-CbRen3FC.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Bs0D6z40.js";import"./index-BQkt_m0M.js";import"./fillDefinitions-v7uJFC5n.js";import"./CartesianChart-SKrFByJl.js";import"./chartDataContext-CL9LYuTC.js";import"./CategoricalChart-BLDVN-we.js";import"./Symbols-BacbO6wc.js";import"./symbol-lOJsz7yE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Den_Dxrm.js";import"./uniqBy-EouXUz0m.js";import"./iteratee-ODtnKqqq.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CJIJVy3Y.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Boqi_o3T.js";import"./useAnimationId-BOcYJ0x2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKWDJTXZ.js";import"./tooltipContext-DYtIp6L_.js";import"./ErrorBarContext-CBoXJ_nN.js";import"./activeStyles-CSbfSjaZ.js";import"./SetGraphicalItem-BTG-GoK8.js";import"./getZIndexFromUnknown-D6Ns2teM.js";import"./useEffectiveDataKey-slRFackc.js";import"./useZoomAwareAnimation-MCLlCvvZ.js";import"./omit-DmTp-U9o.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
