import{R as t}from"./iframe-BsA5CqBd.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DzW9XyOx.js";import{R as l}from"./zIndexSlice-CTZSpi5O.js";import{C as x}from"./ComposedChart-Doexkm7o.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-qtyOj72x.js";import{L as a}from"./Line-CCcKNfR_.js";import{X as c}from"./XAxis-B85BYO7c.js";import{T as g}from"./Tooltip-BcRvNnL8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./Label-D5k2RUrt.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./axisSelectors-CReshegT.js";import"./diverging-B-lx83Er.js";import"./CartesianAxis-Ci87u8wd.js";import"./Layer-B48BI3jL.js";import"./types-a5VdLqQm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./RechartsWrapper-Crxvf9tg.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./dataEntryStyles-Cpzy94PD.js";import"./Rectangle-Dvu9_aSz.js";import"./useAnimationId-D6kfLwxh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./tooltipContext-i7S3vXEH.js";import"./ErrorBarContext-mNJu_IuT.js";import"./activeStyles-BqIozJbk.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./getZIndexFromUnknown-CG51H-Jr.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./omit-CKfyihvB.js";import"./isArguments-xMFJhV03.js";import"./getRadiusAndStrokeWidthFromDot-Cgb_ZLVh.js";import"./Curve-BGA6gQCq.js";import"./step-C0m9nBVz.js";import"./path-BBMZd4YL.js";import"./ActivePoints-TRt032LU.js";import"./Dot-Dlh4-uv3.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./getUniqPayload-Dl987FLv.js";import"./uniqBy-Dw--HoiA.js";import"./iteratee-DmHjcMYQ.js";import"./Cross-DfdwVD5k.js";import"./Sector-Dapbp1Sn.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
