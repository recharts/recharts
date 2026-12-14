import{r as f,R as e}from"./iframe-BQKUQBRr.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BEAvMFwu.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-cgrxxEE0.js";import{C as k}from"./ComposedChart-CXr8rJ8c.js";import{X as K}from"./XAxis-BWHRPopI.js";import{L as v}from"./Legend-D-YYyD-W.js";import{B as a}from"./Bar-DQMU2r2Z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DnGLZXk8.js";import"./get-DkFe6FfX.js";import"./Label-9xj3NMQq.js";import"./Text-D0qaqy31.js";import"./ZIndexLayer-BVFRCDop.js";import"./index-D-AWhft_.js";import"./index-D0tiVMZS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CdhMHOgg.js";import"./redux-toolkit.esm-Dhl7-g4R.js";import"./axisSelectors-Cs0RZMpP.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B_AwBNdk.js";import"./tags-1ets24TJ.js";import"./Layer-7eIAYeNB.js";import"./types-PmyWxycK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dw7HEx0w.js";import"./index-DTvAmmd9.js";import"./index-DxEYA_dZ.js";import"./RechartsWrapper-CLL0bacI.js";import"./index-CGOnF6t6.js";import"./fillDefinitions-BLuGGfHc.js";import"./CartesianChart-BL2-bj8Z.js";import"./chartDataContext-BPrQEp6M.js";import"./CategoricalChart-qSsJZGDs.js";import"./Symbols-BW1POkEF.js";import"./symbol-N0nbrJGg.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-wY4UcvXh.js";import"./Rectangle-pu_iECuk.js";import"./useAnimationId-Y4BAcTu2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYrUODOI.js";import"./tooltipContext-Qj0eD4WL.js";import"./ErrorBarContext-CyssqYyv.js";import"./activeStyles-BKT1e8hi.js";import"./SetGraphicalItem-CCk5tv3-.js";import"./getZIndexFromUnknown-DFKe_e2S.js";import"./useEffectiveDataKey-DLEX0Y9K.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
