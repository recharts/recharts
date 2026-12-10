import{r as f,R as e}from"./iframe-DEas6fpS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CpP_0VCQ.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-MWESn9F9.js";import{C as k}from"./ComposedChart-DIa4SVq8.js";import{X as K}from"./XAxis-xQGCAZMi.js";import{L as v}from"./Legend-Bo4-XDWR.js";import{B as a}from"./Bar-BYX3-kZb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./Label-CH3KyuvF.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BgFespJI.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./axisSelectors-NbZ0EkNE.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BiopOSfW.js";import"./tags-1ets24TJ.js";import"./Layer-CSqO-U2P.js";import"./types-BYe0rVIi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-C6GwJ24H.js";import"./index-8YEN9l83.js";import"./RechartsWrapper-JMLvsWU7.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./Symbols-Gur_Howp.js";import"./symbol-C5vU9y1j.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-E0swztJE.js";import"./Rectangle-DcGf56_K.js";import"./useAnimationId-BAJiujkJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./tooltipContext-sZt6ttyl.js";import"./ErrorBarContext-OQb7SVK3.js";import"./activeStyles-yW4FInR4.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./getZIndexFromUnknown-DReKbN-M.js";import"./useEffectiveDataKey-9KXZzITw.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
