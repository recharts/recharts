import{r as f,R as e}from"./iframe-DzGq_DUr.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ubeD7QrW.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D0SO8wn-.js";import{C as k}from"./ComposedChart-CkFsloaY.js";import{X as K}from"./XAxis-DF8-4Vg5.js";import{L as v}from"./Legend-yAoCSOh4.js";import{B as a}from"./Bar-CL-jVDBx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIviZX7W.js";import"./get-DkFe6FfX.js";import"./Label-DXeT-eqt.js";import"./Text-DjVHvhK4.js";import"./ZIndexLayer-Bl4d7DWe.js";import"./index-BsBYsmoT.js";import"./index-GsOOv5F7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJ2j7UUg.js";import"./redux-toolkit.esm-Bck64nYe.js";import"./axisSelectors-0MwBcBSj.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bq_06ov0.js";import"./tags-1ets24TJ.js";import"./Layer-CDn-xHBY.js";import"./types-BJ7ltILu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BN7vor1p.js";import"./index-D3oux8su.js";import"./index-B788UiK1.js";import"./RechartsWrapper-Ce8_1rUF.js";import"./index-DipBnGfM.js";import"./fillDefinitions-DjR9qchy.js";import"./CartesianChart-Y3FLkjMh.js";import"./chartDataContext-D1JH_n6K.js";import"./CategoricalChart-DAJ9dhot.js";import"./Symbols-Bfrfaad6.js";import"./symbol-Bc-tfAm1.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C_NhFzPC.js";import"./Rectangle-CfPGZBBY.js";import"./useAnimationId-ii_Rf6Nq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BGrMazsM.js";import"./tooltipContext-pNexg8xQ.js";import"./ErrorBarContext-D3RDTtB0.js";import"./activeStyles-CLOM7r5U.js";import"./SetGraphicalItem-LVqpeago.js";import"./getZIndexFromUnknown-_RC6M3fS.js";import"./useEffectiveDataKey-DUMFOcy8.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
