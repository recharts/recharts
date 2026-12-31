import{R as e}from"./iframe-Dw8bzkSQ.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DAILV4nG.js";import{R as h}from"./zIndexSlice-DrjTJiM9.js";import{C as g}from"./ComposedChart-DIj5YIML.js";import{L as x}from"./Line-DOwKaaA5.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-CjGj5gi7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Bd_bIwps.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./Layer-wpvEyzub.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./Label-Bv59mBZH.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-rLv-xDZ0.js";import"./types-BWaKHFg9.js";import"./getTicks-fDcik3lS.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-KCwYuGJx.js";import"./RechartsWrapper-diq01je9.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./CartesianChart-DDJiaTaH.js";import"./chartDataContext-CW-sKWzs.js";import"./CategoricalChart-Dy915mOt.js";import"./once-Cymp7K-m.js";import"./Curve-8MNNaZ6B.js";import"./step-DtX0Eu8y.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BmgJ-n0X.js";import"./dataEntryStyles-BXFQXUYy.js";import"./ActivePoints-DwTSElfA.js";import"./Dot-DEcd47wF.js";import"./Symbols-Db6bYi68.js";import"./symbol-0gFicM1g.js";import"./activeStyles-CMN4GWaI.js";import"./ErrorBarContext-Dn90pPJp.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./useIsDotOffScreen-BV-aPgv3.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./useEffectiveDataKey-e1WTRTge.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DJJPhZaE.js";import"./Rectangle-TLEHolbl.js";import"./util-Dxo8gN5i.js";import"./Sector-BMw8hCrJ.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
