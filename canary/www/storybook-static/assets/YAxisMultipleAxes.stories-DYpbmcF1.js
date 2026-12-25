import{R as t}from"./iframe-C0RgW427.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-zVZFXc0c.js";import{R as l}from"./zIndexSlice-CDxFT96B.js";import{C as x}from"./ComposedChart-Cd7Gy0-5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-cMKiz-iy.js";import{L as a}from"./Line-4UH2iqHJ.js";import{X as c}from"./XAxis-HeWl-utb.js";import{T as g}from"./Tooltip-Df7MwBqH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./Label-q7zZakHd.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./axisSelectors-BPs_fBGM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DODlcWXy.js";import"./tags-1ets24TJ.js";import"./Layer-CMaqN6uA.js";import"./types-2epqA8Gf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-CaHZ8VSp.js";import"./index-DtWG8i4l.js";import"./RechartsWrapper-_XGaZafQ.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFlupJa-.js";import"./Rectangle-F67WZ61e.js";import"./useAnimationId-BXEBwY9z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CB2Yi_0P.js";import"./tooltipContext-CN4S3CJW.js";import"./ErrorBarContext-90NCsIn-.js";import"./activeStyles-DtBJDYEF.js";import"./SetGraphicalItem-DilKp3fX.js";import"./getZIndexFromUnknown-DENmHUCL.js";import"./useEffectiveDataKey-6UU6eLtC.js";import"./useIsDotOffScreen-DoBAHQ3_.js";import"./Curve-D-QKRAyl.js";import"./step-BtH6EWzr.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DCXE1CY9.js";import"./Dot-4c3k0KJ5.js";import"./Symbols-DXIUVT2i.js";import"./symbol-CemGHbzk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-4_Uixb3-.js";import"./Sector-GRGVumui.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
