import{r as f,R as e}from"./iframe-Bk2FBlBy.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CrBTz1cM.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-tCGZcXQA.js";import{C as k}from"./ComposedChart-BU6isc7_.js";import{X as K}from"./XAxis-ClGWNf0X.js";import{L as v}from"./Legend-CIoSioBm.js";import{B as a}from"./Bar-CfOYpQ3l.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFh6EgsU.js";import"./get-CjriyByo.js";import"./Label-DfN9jVPU.js";import"./Text-CvXm66kV.js";import"./ZIndexLayer-wWIZ3VAd.js";import"./index-Brn0fDV-.js";import"./index-Dl6OZ8wd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-GfAITIDl.js";import"./redux-toolkit.esm-DAEps62D.js";import"./axisSelectors-DBBdI7-R.js";import"./diverging-vbCcIHW7.js";import"./CartesianAxis-B5eioDlB.js";import"./Layer-ENrpujxh.js";import"./types-D1nXLJSd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C71eb6yW.js";import"./index-DC5iq4Ck.js";import"./index-Dhu7JZ85.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DQKq1xY_.js";import"./index-BoS9pkYc.js";import"./fillDefinitions-BIvmW3H-.js";import"./CartesianChart-B7YMzi3b.js";import"./chartDataContext-B2uQtcqR.js";import"./CategoricalChart-D1qGgNKu.js";import"./Symbols-CxWsvbir.js";import"./symbol-D9wHgR8M.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-TLUz65Qy.js";import"./uniqBy-C0r1xD3w.js";import"./iteratee-B4KXBB42.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-BtlvDkz2.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BfyDzSq1.js";import"./useAnimationId-C3bFKbx1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BTzHk83r.js";import"./tooltipContext-DQIXhyrq.js";import"./ErrorBarContext-O05jMPK8.js";import"./activeStyles-DZGUfmOO.js";import"./SetGraphicalItem-DBfhrUx9.js";import"./getZIndexFromUnknown-D6OBYxLd.js";import"./useEffectiveDataKey-B6FamOhR.js";import"./omit-B675JC1A.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
