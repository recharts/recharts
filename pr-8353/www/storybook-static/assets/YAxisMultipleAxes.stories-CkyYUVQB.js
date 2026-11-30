import{R as t}from"./iframe-Bk2FBlBy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CrBTz1cM.js";import{R as l}from"./zIndexSlice-tCGZcXQA.js";import{C as x}from"./ComposedChart-BU6isc7_.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CfOYpQ3l.js";import{L as a}from"./Line-DWi00_Ou.js";import{X as c}from"./XAxis-ClGWNf0X.js";import{T as g}from"./Tooltip-BT_RX3XY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFh6EgsU.js";import"./get-CjriyByo.js";import"./Label-DfN9jVPU.js";import"./Text-CvXm66kV.js";import"./ZIndexLayer-wWIZ3VAd.js";import"./index-Brn0fDV-.js";import"./index-Dl6OZ8wd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-GfAITIDl.js";import"./redux-toolkit.esm-DAEps62D.js";import"./axisSelectors-DBBdI7-R.js";import"./diverging-vbCcIHW7.js";import"./CartesianAxis-B5eioDlB.js";import"./Layer-ENrpujxh.js";import"./types-D1nXLJSd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C71eb6yW.js";import"./index-DC5iq4Ck.js";import"./index-Dhu7JZ85.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DQKq1xY_.js";import"./index-BoS9pkYc.js";import"./fillDefinitions-BIvmW3H-.js";import"./CartesianChart-B7YMzi3b.js";import"./chartDataContext-B2uQtcqR.js";import"./CategoricalChart-D1qGgNKu.js";import"./dataEntryStyles-BtlvDkz2.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BfyDzSq1.js";import"./useAnimationId-C3bFKbx1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BTzHk83r.js";import"./tooltipContext-DQIXhyrq.js";import"./ErrorBarContext-O05jMPK8.js";import"./activeStyles-DZGUfmOO.js";import"./SetGraphicalItem-DBfhrUx9.js";import"./getZIndexFromUnknown-D6OBYxLd.js";import"./useEffectiveDataKey-B6FamOhR.js";import"./omit-B675JC1A.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DUpnWkkr.js";import"./Curve-BzoFAxw2.js";import"./step-DfX3Ea8K.js";import"./path-BBMZd4YL.js";import"./ActivePoints-AMOp_uLg.js";import"./Dot-C1VC8vBE.js";import"./Symbols-CxWsvbir.js";import"./symbol-D9wHgR8M.js";import"./getUniqPayload-TLUz65Qy.js";import"./uniqBy-C0r1xD3w.js";import"./iteratee-B4KXBB42.js";import"./Cross-Bdm2O57H.js";import"./Sector-D7EPjuy8.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
