import{R as t}from"./iframe-DzGq_DUr.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ubeD7QrW.js";import{R as l}from"./zIndexSlice-D0SO8wn-.js";import{C as x}from"./ComposedChart-CkFsloaY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CL-jVDBx.js";import{L as a}from"./Line-CljESJ2L.js";import{X as c}from"./XAxis-DF8-4Vg5.js";import{T as g}from"./Tooltip-JLKQwDYs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIviZX7W.js";import"./get-DkFe6FfX.js";import"./Label-DXeT-eqt.js";import"./Text-DjVHvhK4.js";import"./ZIndexLayer-Bl4d7DWe.js";import"./index-BsBYsmoT.js";import"./index-GsOOv5F7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJ2j7UUg.js";import"./redux-toolkit.esm-Bck64nYe.js";import"./axisSelectors-0MwBcBSj.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bq_06ov0.js";import"./tags-1ets24TJ.js";import"./Layer-CDn-xHBY.js";import"./types-BJ7ltILu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BN7vor1p.js";import"./index-D3oux8su.js";import"./index-B788UiK1.js";import"./RechartsWrapper-Ce8_1rUF.js";import"./index-DipBnGfM.js";import"./fillDefinitions-DjR9qchy.js";import"./CartesianChart-Y3FLkjMh.js";import"./chartDataContext-D1JH_n6K.js";import"./CategoricalChart-DAJ9dhot.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C_NhFzPC.js";import"./Rectangle-CfPGZBBY.js";import"./useAnimationId-ii_Rf6Nq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BGrMazsM.js";import"./tooltipContext-pNexg8xQ.js";import"./ErrorBarContext-D3RDTtB0.js";import"./activeStyles-CLOM7r5U.js";import"./SetGraphicalItem-LVqpeago.js";import"./getZIndexFromUnknown-_RC6M3fS.js";import"./useEffectiveDataKey-DUMFOcy8.js";import"./getMaxDotSize-fMLTzFJi.js";import"./Curve-TDcXrb3W.js";import"./step-DvKIzDvM.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DrpggTYS.js";import"./Dot-MYxiD7km.js";import"./Symbols-Bfrfaad6.js";import"./symbol-Bc-tfAm1.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CbS3O-50.js";import"./Sector-DbNlTj1Z.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
