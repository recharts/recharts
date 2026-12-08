import{R as t}from"./iframe-DuznBmXJ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CelIgwHj.js";import{R as l}from"./zIndexSlice-B-VWaANw.js";import{C as x}from"./ComposedChart-RcifMlrl.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BUeAdL3n.js";import{L as a}from"./Line-CJuIW4mn.js";import{X as c}from"./XAxis-B4EWql2F.js";import{T as g}from"./Tooltip-gSKNzMWI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./Label-ReAE7ceX.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./axisSelectors-budk_OOT.js";import"./diverging-Bt6_Dju8.js";import"./CartesianAxis-DPUPk0N8.js";import"./Layer-CzUgFq5Z.js";import"./types-DFQDuy-C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./RechartsWrapper-C3GwGo3I.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./dataEntryStyles-DuJMscG2.js";import"./Rectangle-BCD9hKLu.js";import"./useAnimationId-BTUCrktk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./tooltipContext-CHHR9OvI.js";import"./ErrorBarContext-u4EHRW61.js";import"./activeStyles-Dn_EGORr.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./getZIndexFromUnknown-Bp0TMCO3.js";import"./useEffectiveDataKey-CRNkNcSV.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./omit-FrzhTfSG.js";import"./isArguments-DjVbbG0R.js";import"./getRadiusAndStrokeWidthFromDot-BcjN-XXZ.js";import"./Curve-C6NOWXmM.js";import"./step-D_-2enQl.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BUqKyT8q.js";import"./Dot-CFW_ly3O.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./getUniqPayload-Bd8t25fp.js";import"./uniqBy-CjNYg6hB.js";import"./iteratee-DabBRMdD.js";import"./Cross-BeJic1S1.js";import"./Sector-DCZnd1f4.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
