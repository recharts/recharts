import{r as f,R as e}from"./iframe-_619MQoL.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-FKTFlUWU.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-0Wgro5qm.js";import{C as k}from"./ComposedChart-Bmt51NRJ.js";import{X as K}from"./XAxis-CUDSmxNw.js";import{L as v}from"./Legend-U-aVdTEM.js";import{B as a}from"./Bar-B9Pjtzvp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-d_X6_hOS.js";import"./get-DleaNqK5.js";import"./Label-DTsnTEZW.js";import"./Text-YG_kA-y7.js";import"./ZIndexLayer-Vo5Vbenn.js";import"./index-CRr2AWtG.js";import"./index-DgKbgq-F.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B4N0xF4m.js";import"./redux-toolkit.esm-C0COx4mJ.js";import"./axisSelectors-T_MXp4xV.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DgHzegCx.js";import"./Layer-Bc6a_8zS.js";import"./types-CbiWO33b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CegbXE81.js";import"./index-DIPt0DqW.js";import"./index-Iy36wSVR.js";import"./RechartsWrapper-Czj-l0AI.js";import"./index-Dfy78OoQ.js";import"./fillDefinitions-B74qvHkU.js";import"./CartesianChart-uqYxk8Pd.js";import"./chartDataContext-D-stDyLw.js";import"./CategoricalChart-COzx3kDq.js";import"./Symbols-D4nr887C.js";import"./symbol-C9Ml5zjg.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-BEXId1m3.js";import"./Rectangle-DhSdXJOS.js";import"./useAnimationId-dODg-PgW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-3dmcFZ10.js";import"./tooltipContext-DqkQk306.js";import"./ErrorBarContext-CkEQFzha.js";import"./activeStyles-f1P4Co38.js";import"./SetGraphicalItem-wFzLArLf.js";import"./getZIndexFromUnknown-CEUqmSXo.js";import"./useEffectiveDataKey-lK0_sfzh.js";import"./useZoomAwareAnimation-DJ0-TxPX.js";import"./omit-DtYqdo4h.js";import"./isArguments-Lv4lmK_Z.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
