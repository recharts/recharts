import{r as f,R as e}from"./iframe-CZ5xiJ6q.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BVhHZ0ij.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C3eGtfxx.js";import{C as k}from"./ComposedChart-AsuZJk-f.js";import{X as K}from"./XAxis-CSOyFWhw.js";import{L as v}from"./Legend-BKrAUahM.js";import{B as a}from"./Bar-CO1CD_wN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BLnI4okZ.js";import"./get-DleaNqK5.js";import"./Label-CPys_uBI.js";import"./Text-Dj56mS2F.js";import"./ZIndexLayer-BDETzVAN.js";import"./index-DIFZssaW.js";import"./index-DU5DqQLf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BpGi8N47.js";import"./redux-toolkit.esm-BHFXMNUl.js";import"./axisSelectors-j_EVqmfd.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Coqd12AB.js";import"./Layer-BxU8y9n8.js";import"./types-RlU8NY48.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dqv5FLuD.js";import"./index-DPNDjl_2.js";import"./index-CDdbeiXF.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-CKtuQdxz.js";import"./index-BUAGe03l.js";import"./fillDefinitions-DZsTLDIW.js";import"./CartesianChart-D2s_iE6p.js";import"./chartDataContext-o41BzgSr.js";import"./CategoricalChart--0jE4Mck.js";import"./Symbols--w_kSC-m.js";import"./symbol-DRvJpH-E.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-BOmhksy-.js";import"./Rectangle-CL4ofZH0.js";import"./useAnimationId-_8_cCcUM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CA9-QFn5.js";import"./tooltipContext-C6q6drr1.js";import"./ErrorBarContext-C4TJBWQ1.js";import"./activeStyles-DHSbA_rm.js";import"./SetGraphicalItem-CsraHITA.js";import"./getZIndexFromUnknown-BncPVzgh.js";import"./useEffectiveDataKey-DF3aCD_X.js";import"./omit-CqfrXqCu.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
