import{R as t}from"./iframe--DsuA8we.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CmM42ySO.js";import{R as l}from"./zIndexSlice-DeolDbkW.js";import{C as x}from"./ComposedChart-BB8t0mTk.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CEx1qPWa.js";import{L as a}from"./Line-yWg_tUoA.js";import{X as c}from"./XAxis-DilDC2VP.js";import{T as g}from"./Tooltip-BCq1cSOL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgPBpJdW.js";import"./get-cmkoey9f.js";import"./Label-ec-Tk8zz.js";import"./Text-BGnsH_xF.js";import"./ZIndexLayer-BjJzFe0F.js";import"./index-boW6wX-Y.js";import"./index-79AMz95e.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DX3x5WXm.js";import"./redux-toolkit.esm-DgHeTGfL.js";import"./axisSelectors-CimkkmBG.js";import"./diverging-B6DmXYlu.js";import"./CartesianAxis-BjT8yFxZ.js";import"./Layer-u2pcuxJ9.js";import"./types-CF4tD60p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dfv3guMu.js";import"./index-B7Vr9s4s.js";import"./index-BECvgV1W.js";import"./RechartsWrapper-7T6Xpqqi.js";import"./index-2k5LRUgi.js";import"./fillDefinitions-BchCuhew.js";import"./CartesianChart-BRBgJiGX.js";import"./chartDataContext-CKGo_OJS.js";import"./CategoricalChart-BbTzq1A3.js";import"./dataEntryStyles-BKY6Vc7I.js";import"./Rectangle-CbH7LpLy.js";import"./useAnimationId-DkDYWFs9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CcAlL5K0.js";import"./tooltipContext-Dh8mRkhf.js";import"./ErrorBarContext-ClNoicVr.js";import"./activeStyles-qj3xyEPJ.js";import"./SetGraphicalItem-BqREqaJc.js";import"./getZIndexFromUnknown-CBfJD5hO.js";import"./useEffectiveDataKey-Bgutl-q6.js";import"./useZoomAwareAnimation-XiW9nHiI.js";import"./omit-vqHHQunq.js";import"./isArguments-B17H6Pa6.js";import"./getRadiusAndStrokeWidthFromDot-bXBt6N62.js";import"./Curve-BddwsN1z.js";import"./step-DIw5QiRL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B2Zg8g0D.js";import"./Dot-DvF-Nqyf.js";import"./Symbols-qlOYPnZ6.js";import"./symbol-BiEVTujK.js";import"./getUniqPayload-mQVKxjql.js";import"./uniqBy-l7ASEH2k.js";import"./iteratee-JEjRPrrF.js";import"./Cross-CGUAC7UR.js";import"./Sector-BYMDXkI1.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
